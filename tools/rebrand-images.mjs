#!/usr/bin/env node
/**
 * tools/rebrand-images.mjs
 *
 * White-labels the pixels of the imported User Guide screenshots
 * (public/docs-assets/images). tools/import-docs.mjs already rewrites
 * branding in text, slugs and file names, but the screenshots themselves were
 * taken in the source product and still show its logo and wording.
 *
 * Per image it:
 *   1. finds the source logo (blue round pin + dark word mark) by colour
 *      blobs + normalised cross-correlation against an embedded template, at
 *      any scale, and replaces it with the OneGPS header logo;
 *   2. runs OCR (Tesseract, English + Russian) and
 *      - replaces the word "Pilot" (and close OCR misreads of it) with "OneGPS",
 *      - pixelates Cyrillic words (map labels, demo user names);
 *   3. lists every uncertain candidate for manual review instead of editing it.
 *
 * Detection runs here; pixel edits are drawn by tools/rebrand-images.ps1
 * (Windows PowerShell + GDI+, the same toolchain as tools/resize-images.ps1)
 * so replacement text uses real fonts (Montserrat for the logo, as in the
 * site header).
 *
 * Usage:
 *   node tools/rebrand-images.mjs                 # scan + edit changed images
 *   node tools/rebrand-images.mjs --dry-run       # scan + report, edit nothing
 *   node tools/rebrand-images.mjs --only=a.jpg,b.jpg
 *   node tools/rebrand-images.mjs --no-ocr        # logo replacement only
 *   node tools/rebrand-images.mjs --all           # ignore the scan cache
 *
 * Runs are incremental: the hash of every image is stored after it has been
 * scanned, so a re-run only looks at images that are new or changed (e.g.
 * after `npm run import:docs -- --fresh`). Edits are idempotent: a replaced
 * logo or word is no longer detected.
 *
 * Output (not committed): node_modules/.cache/docs-rebrand/report.html with
 * before/after crops of every edit and every candidate left for review.
 */

import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { execFile, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { Jimp, ResizeStrategy } from 'jimp'
import { createWorker } from 'tesseract.js'
import { brandify, brandifyToken } from './white-label.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ASSET_DIR = path.join(ROOT, 'public', 'docs-assets', 'images')
const CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'docs-rebrand')
const CROP_DIR = path.join(CACHE_DIR, 'crops')
const STATE_FILE = path.join(CACHE_DIR, 'state.json')
const OCR_CACHE_DIR = path.join(CACHE_DIR, 'ocr')
const EDIT_SCRIPT = path.join(ROOT, 'tools', 'rebrand-images.ps1')
// Same encoder setting as tools/import-docs.mjs, so edited files stay in line.
const JPEG_QUALITY = 72
// Bumping this invalidates the scan cache (detection rules changed).
const RULES_VERSION = 1

const args = new Map(process.argv.slice(2).map((arg) => {
  const [key, value] = arg.replace(/^--/, '').split('=')
  return [key, value ?? true]
}))
const DRY_RUN = args.has('dry-run')
const USE_OCR = !args.has('no-ocr')
const IGNORE_CACHE = args.has('all')
const ONLY = args.has('only') ? new Set(String(args.get('only')).split(',')) : null

// ---------------------------------------------------------------------------
// Logo detection
// ---------------------------------------------------------------------------

// 41×16 grayscale crop of the source logo as it appears at scale 1 in the
// guide (pin at 1,1, 14 px tall; word mark at x 15–40, y 5–11). Embedded so
// detection keeps working after the screenshots themselves are rebranded.
const TEMPLATE = {
  w: 41,
  h: 16,
  pinX: 1,
  pinY: 1,
  pinH: 14,
  word: { x0: 15, x1: 40, y0: 5, y1: 11 },
  gray: Buffer.from(
    '9fb27Ov39+7q7+3s9fHz+fr29ufw7vby9vvr+Pzv/+zs+/zt5fX29fPx8vT09fjp6PHx8O3u9PPt/ev47vT19uf1+u3u+Ons8+7z+Pr/9vX18/X19vfiwK+szt/q+PTy9e3z5Prs+vP78fb5/vD0+O//++/r8frj9vf29/jmvY5jak5XgsHt+On0+fb1/uv38uj47+fy9e70/fPr+Pzy9fny8vP197hyXl16cWF1kr709+/x8/n+/vb0//////D///X08f/29//3/PDx8vHTflVmcZ3Vz76Actvz256YnLP1qKndmqPqjY+QhZ7E/LuLnImf8fP08rJeW2xVjPDz6YFLwu+/NhoOPrgpJscnQtY7EBoiADGdZA0AAFru8PLzl1xrXWOY9PDrfGaT8e/D3XAOezIpyh1H++XdyeTNIzLfrQCL3fT08+6ZWGZjbry3qa2BV5jxyD5BDxSoOyfAL0z4/4cq4v9EMtq6B5f/9PTz9qNPZIupk2Vjb3pTrfOxAziT0P4yGM0jHXmopxYeTwtV9LwAeP309PP4yIalvrRiXWlbX2bS88Q9iPL+9VRX1VQ8Lz/Yt0dKc8v/w0Wh//T08/3w5PfSaWRzcVhamfH499rt+Ov+5ens4N3m5f//8O3///rs0vX39PTz+Pb198RPYGlYdZXY+vHs/Pn25/L89P//7PP96Of+8/by7P3//uT09PP38Ofm0J56hoC34vr47/r28vv66uzt2ez/+fD9/ujx8v/27PHx+vT08/L5+/X17Nbp5fX88O319O768PP48PT/5/309fvp+vrr9fLu/vP29PTz9PTz8/T09PTz8/Pz9PTx8fLz8/X29/T09PT09PT09PT09PT09PT09PQ=',
    'base64'
  )
}

const isPinBlue = (r, g, b) => b > r + 60 && b > 140
const lum = (data, i) => 0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]

/** The template resampled to scale `s`, as a Float32 gray image. */
const templateCache = new Map()
function scaledTemplate(s) {
  const key = s.toFixed(3)
  if (templateCache.has(key)) return templateCache.get(key)
  const w = Math.max(1, Math.round(TEMPLATE.w * s))
  const h = Math.max(1, Math.round(TEMPLATE.h * s))
  const out = new Float32Array(w * h)
  // bilinear sampling of the embedded grayscale template
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const fx = Math.min(TEMPLATE.w - 1, Math.max(0, (x + 0.5) / s - 0.5))
      const fy = Math.min(TEMPLATE.h - 1, Math.max(0, (y + 0.5) / s - 0.5))
      const x0 = Math.floor(fx), y0 = Math.floor(fy)
      const x1 = Math.min(TEMPLATE.w - 1, x0 + 1), y1 = Math.min(TEMPLATE.h - 1, y0 + 1)
      const ax = fx - x0, ay = fy - y0
      const g = (xx, yy) => TEMPLATE.gray[yy * TEMPLATE.w + xx]
      out[y * w + x] = (g(x0, y0) * (1 - ax) + g(x1, y0) * ax) * (1 - ay) + (g(x0, y1) * (1 - ax) + g(x1, y1) * ax) * ay
    }
  }
  const t = { w, h, px: out }
  templateCache.set(key, t)
  return t
}

/** Normalised cross-correlation of template `t` placed at (ox, oy) in gray image `g`. */
function ncc(g, t, ox, oy) {
  if (ox < 0 || oy < 0 || ox + t.w > g.w || oy + t.h > g.h) return -1
  const n = t.w * t.h
  let sa = 0, sb = 0, saa = 0, sbb = 0, sab = 0
  for (let y = 0; y < t.h; y++) {
    const row = (oy + y) * g.w + ox
    for (let x = 0; x < t.w; x++) {
      const a = g.px[row + x], b = t.px[y * t.w + x]
      sa += a; sb += b; saa += a * a; sbb += b * b; sab += a * b
    }
  }
  const va = saa - sa * sa / n, vb = sbb - sb * sb / n
  return va > 0 && vb > 0 ? (sab - sa * sb / n) / Math.sqrt(va * vb) : -1
}

function blueComponents(bm) {
  const { width: W, height: H, data } = bm
  const mask = new Uint8Array(W * H)
  for (let p = 0; p < W * H; p++) if (isPinBlue(data[p * 4], data[p * 4 + 1], data[p * 4 + 2])) mask[p] = 1
  const out = []
  const stack = []
  for (let p = 0; p < W * H; p++) {
    if (mask[p] !== 1) continue
    let x0 = W, y0 = H, x1 = 0, y1 = 0, n = 0
    mask[p] = 2
    stack.push(p)
    while (stack.length) {
      const q = stack.pop(), x = q % W, y = (q / W) | 0
      n++
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue
          const r = ny * W + nx
          if (mask[r] === 1) { mask[r] = 2; stack.push(r) }
        }
      }
    }
    out.push({ x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, n })
  }
  return out
}

/**
 * Returns logo matches. Thresholds were set by reviewing every candidate across
 * the 3 082 imported screenshots: the overall score alone confuses the logo
 * with blue UI buttons, so the word mark must also be dark and the blob round
 * (the corners of a pin's bounding box are not blue; checkboxes' are).
 */
function detectLogos(bm, g, components) {
  const found = []
  for (const c of components) {
    if (c.h < 7 || c.h > 120) continue
    const aspect = c.w / c.h
    if (aspect < 0.6 || aspect > 1.4 || c.n < 0.35 * c.w * c.h) continue

    const s = c.h / TEMPLATE.pinH
    const t = scaledTemplate(s)
    const bx = Math.round(c.x - TEMPLATE.pinX * s)
    const by = Math.round(c.y - TEMPLATE.pinY * s)
    let best = { score: -1 }
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const score = ncc(g, t, bx + dx, by + dy)
        if (score > best.score) best = { score, x: bx + dx, y: by + dy, w: t.w, h: t.h }
      }
    }
    if (best.score < 0.35) continue

    const { x0, x1, y0, y1 } = TEMPLATE.word
    let dark = 0, n = 0
    for (let y = best.y + Math.round(y0 * s); y <= best.y + Math.round(y1 * s); y++) {
      for (let x = best.x + Math.round(x0 * s); x <= best.x + Math.round(x1 * s); x++) {
        if (x < 0 || y < 0 || x >= g.w || y >= g.h) continue
        n++
        if (g.px[y * g.w + x] < 90) dark++
      }
    }
    const darkRatio = n ? dark / n : 0

    const k = Math.max(1, Math.round(c.h * 0.12))
    let corners = 0
    for (const [cx, cy] of [[c.x + k - 1, c.y + k - 1], [c.x + c.w - k, c.y + k - 1], [c.x + k - 1, c.y + c.h - k], [c.x + c.w - k, c.y + c.h - k]]) {
      const i = (cy * bm.width + cx) * 4
      if (isPinBlue(bm.data[i], bm.data[i + 1], bm.data[i + 2])) corners++
    }

    // (no false match at 0.6 or above had more than 3% dark pixels)
    const sure = (best.score >= 0.6 && darkRatio >= 0.2 && corners <= 2) ||
      (darkRatio >= 0.28 && ((best.score >= 0.55 && corners <= 2) || (best.score >= 0.42 && corners === 0)))
    const maybe = !sure && best.score >= 0.38 && corners <= 1 && darkRatio >= 0.2
    if (!sure && !maybe) continue

    // When the scale estimate is a little short, the word mark's last letter
    // reaches past the template box: grow the box over that dark ink.
    const x = Math.max(0, best.x)
    let right = Math.min(bm.width, best.x + best.w)
    const bandTop = best.y + Math.round(y0 * s), bandBottom = best.y + Math.round(y1 * s)
    const inkAt = (col) => {
      for (let yy = Math.max(0, bandTop); yy <= Math.min(g.h - 1, bandBottom); yy++) if (g.px[yy * g.w + col] < 110) return true
      return false
    }
    for (let grown = 0; right < bm.width && grown < 6 * s && inkAt(right); grown++) right++
    if (right > best.x + best.w) right = Math.min(bm.width, right + 1)

    found.push({
      kind: 'logo',
      action: sure ? 'edit' : 'review',
      x,
      y: Math.max(0, best.y),
      w: right - x,
      h: Math.min(best.h, bm.height - Math.max(0, best.y)),
      scale: +s.toFixed(2),
      score: +best.score.toFixed(2),
      detail: `logo match ${best.score.toFixed(2)}, word mark ${(darkRatio * 100).toFixed(0)}% dark, ${corners} blue corners`
    })
  }
  return found
}

// ---------------------------------------------------------------------------
// OCR: "Pilot" wording and Cyrillic text
// ---------------------------------------------------------------------------

function levenshtein(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
  }
  return d[a.length][b.length]
}

// Real words one OCR edit away from "pilot" that must never be replaced.
const NOT_PILOT = new Set(['plot', 'plots', 'pivot', 'pilaf', 'pinot'])
const CYRILLIC = /[Ѐ-ӿ]/g
// Cyrillic letters with no Latin look-alike. With the Russian model loaded,
// Tesseract reads English words such as "Type", "CAN" or "Max" as "Туре",
// "САМ", "Мах"; a word only counts as Cyrillic if it has one of these.
const CYRILLIC_ONLY = /[БбГгДдЁёЖжЗзИиЙйЛлПпФфЦцЧчШшЩщЪъЫыЬьЭэЮюЯя]/

/** Classifies one OCR word; `next` is the following word on the same line. */
function classifyWord(word, next) {
  const raw = word.text.trim()
  const letters = raw.toLowerCase().replace(/[^a-zЀ-ӿ]/g, '')
  const conf = word.confidence
  const box = word.bbox

  const cyr = (raw.match(CYRILLIC) || []).length
  if (cyr >= 3 && cyr / Math.max(1, letters.length) >= 0.6 && CYRILLIC_ONLY.test(raw)) {
    // three-letter readings are often small English words or icons ("Add" -> "Аля")
    return { kind: 'cyrillic', action: conf >= (cyr <= 3 ? 85 : 60) ? 'edit' : 'review', box, text: raw, conf }
  }

  if (!letters || /[Ѐ-ӿ]/.test(letters)) return null
  if (letters.includes('pilot') && letters !== 'pilot' && letters !== 'pilots') {
    // Compounds (host names, e-mail addresses, identifiers) get the same
    // replacement as in the guide text; terms the rules do not cover, or a
    // doubtful reading, are left for review.
    const replacement = whiteLabelWord(raw)
    const action = replacement !== raw && conf >= 80 ? 'edit' : 'review'
    return { kind: 'pilot', action, box, text: raw, conf, replacement }
  }
  const nextIsTeam = next && /^team$/i.test(next.text.replace(/[^a-z]/gi, ''))
  if ((letters.length < 4 && !nextIsTeam) || letters.length > 6 || NOT_PILOT.has(letters)) return null
  const dist = Math.min(levenshtein(letters, 'pilot'), levenshtein(letters, 'pilots'))
  const pilot = (action) => ({ kind: 'pilot', action, box, text: raw, conf, withNext: nextIsTeam ? next : null })
  if (dist === 0 && conf >= 50) return pilot('edit')
  if (dist === 1 && (conf >= 60 || nextIsTeam)) return pilot('edit')
  if (dist === 2 && nextIsTeam && conf >= 40) return pilot('edit')
  if (dist <= 2 && conf >= 50) return pilot('review')
  // "<word> Team" is how extension authors are labelled; a badly misread
  // "Pilot Team" ("Pact Team", "uot Team") is read again from a close-up
  if (nextIsTeam && letters.length >= 2 && letters.length <= 6) return pilot('review')
  return null
}

/**
 * The guide-text replacement for a compound OCR word. `brandify` is the text
 * rule set (it protects URLs and e-mail hosts); identifiers such as
 * `pilot_okdesk` need the file-name variant because `\b` does not separate
 * `pilot` from `_`.
 */
function whiteLabelWord(raw) {
  // OCR sometimes doubles a URL's path slash ("pilot-gps.com//qr"); keep it out of the redrawn text
  const text = brandify(raw)
  if (text !== raw) return text.replace(/([^:/])\/{2,}/g, '$1/')
  return /(^|_)pilot(_|$)/i.test(raw) ? brandifyToken(raw) : raw
}

/** "OneGPS" in the letter case of the word it replaces (PILOT -> ONEGPS). */
function brandFor(word) {
  const letters = word.replace(/[^a-z]/gi, '')
  if (letters.length > 1 && letters === letters.toUpperCase()) return 'ONEGPS'
  if (letters && letters === letters.toLowerCase()) return 'onegps'
  return 'OneGPS'
}

function* ocrWords(data) {
  for (const block of data.blocks ?? []) {
    for (const para of block.paragraphs ?? []) {
      for (const line of para.lines ?? []) yield line.words ?? []
    }
  }
}

/**
 * OCR of one region of `image`, upscaled by `scale`: lines of { text, confidence, bbox }.
 * The full page gets a fixed contrast boost; a close-up is histogram-stretched
 * instead, which recovers pale text on a tinted row (a selected list item)
 * that Tesseract otherwise does not see at all.
 */
async function recognize(worker, image, region, scale, closeUp = false) {
  // grey + contrast before upscaling: same result, a ninth of the pixels
  const grey = image.clone().crop(region).greyscale()
  const prepared = (closeUp ? grey.normalize() : grey.contrast(0.2))
    .resize({ w: Math.round(region.w * scale), h: Math.round(region.h * scale), mode: ResizeStrategy.BICUBIC })
  const { data } = await worker.recognize(await prepared.getBuffer('image/png'), {}, { blocks: true })
  return [...ocrWords(data)].map((words) => words.map(({ text, confidence, bbox }) => ({ text, confidence, bbox })))
}

/** Hits (in image coordinates) for OCR `lines` read from `region` at `scale`. */
function classifyLines(lines, image, region, scale) {
  const { width, height } = image.bitmap
  const hits = []
  for (const words of lines) {
    words.forEach((word, i) => {
      const hit = classifyWord(word, words[i + 1])
      if (!hit) return
      // "Pilot Team" is redrawn as one phrase: "OneGPS" is wider than "Pilot"
      const b = hit.withNext
        ? { x0: hit.box.x0, y0: Math.min(hit.box.y0, hit.withNext.bbox.y0), x1: hit.withNext.bbox.x1, y1: Math.max(hit.box.y1, hit.withNext.bbox.y1) }
        : hit.box
      const x = Math.max(0, region.x + Math.floor(b.x0 / scale) - 1)
      const y = Math.max(0, region.y + Math.floor(b.y0 / scale) - 1)
      hits.push({
        kind: hit.kind,
        action: hit.action,
        x,
        y,
        w: Math.min(width - x, region.x + Math.ceil(b.x1 / scale) + 1 - x),
        h: Math.min(height - y, region.y + Math.ceil(b.y1 / scale) + 1 - y),
        text: hit.text,
        // keep punctuation around the word: "Pilot:" -> "OneGPS:"
        replacement: hit.replacement ?? hit.text.replace(/[a-z]+/i, brandFor(hit.text)) + (hit.withNext ? ` ${hit.withNext.text.replace(/[^a-z]/gi, '')}` : ''),
        conf: hit.conf,
        detail: `OCR "${hit.text}${hit.withNext ? ' ' + hit.withNext.text : ''}" (${Math.round(hit.conf)}%)`
      })
    })
  }
  return hits
}

/**
 * The Russian model reads some English UI words as Cyrillic look-alikes
 * ("Road" -> "Раде"). Before such a word is pixelated, it is read again from
 * a close-up with the English-only model: a confident Latin word there that
 * the guide's own English text also uses means the text is English, and it
 * stays as it is (listed for review instead). The vocabulary check matters:
 * that model also turns real Russian into Latin look-alikes ("Лада" -> "Napa").
 */
let guideWords
async function englishVocabulary() {
  if (!guideWords) {
    const { default: pages } = await import(pathToFileURL(path.join(ROOT, 'src', 'docs', 'search', '7.10.js')).href)
    guideWords = new Set(pages.flatMap((p) => [p.t, ...(p.h ?? []), p.x].join(' ').toLowerCase().match(/[a-z]{3,}/g) ?? []))
  }
  return guideWords
}

async function checkEnglish(eng, image, hit) {
  const vocabulary = await englishVocabulary()
  const { width, height } = image.bitmap
  const x = Math.max(0, hit.x - hit.h), y = Math.max(0, hit.y - hit.h)
  const region = { x, y, w: Math.min(width - x, hit.w + 2 * hit.h), h: Math.min(height - y, hit.h * 3) }
  const scale = 3
  for (const words of await recognize(eng, image, region, scale, true)) {
    for (const { text, confidence, bbox } of words) {
      const box = { x: region.x + bbox.x0 / scale, y: region.y + bbox.y0 / scale, w: (bbox.x1 - bbox.x0) / scale, h: (bbox.y1 - bbox.y0) / scale }
      const word = text.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '')
      // the Latin word must span the hit: "Don" inside "Нахичевань-на-Дону" is not a reading of it
      if (overlaps(box, hit) && box.w >= hit.w * 0.6 && word.length >= 3 && vocabulary.has(word) && confidence >= 75) {
        return { ...hit, action: 'review', detail: `${hit.detail}, reads as English "${text}" (${Math.round(confidence)}%)` }
      }
    }
  }
  return hit
}

async function ocrImage({ main: worker, eng }, image, hash) {
  const { width, height } = image.bitmap
  // Guide screenshots are downscaled to 900 px, so UI text is 5–8 px tall;
  // Tesseract needs it upscaled to read it at all.
  const full = { x: 0, y: 0, w: width, h: height }
  const scale = Math.min(3, 4000 / Math.max(width, height))
  // The full-page pass is the slow part (up to ~30 s for a map screenshot), so
  // its raw words are cached by image content: changing the rules does not
  // need a new OCR pass.
  const cacheFile = path.join(OCR_CACHE_DIR, `${hash}.json`)
  let lines
  if (existsSync(cacheFile)) lines = JSON.parse(await readFile(cacheFile, 'utf8'))
  else {
    lines = await recognize(worker, image, full, scale)
    await writeFile(cacheFile, JSON.stringify(lines), 'utf8')
  }
  const hits = classifyLines(lines, image, full, scale)
  // An uncertain "Pilot" is read once more from a close-up crop, where small
  // text is recognised far more reliably than in the whole screenshot.
  // (Not done for Cyrillic: map screenshots hold dozens of tiny labels, and
  // close-ups did not raise their confidence enough to justify the time.)
  const out = []
  for (const hit of hits) {
    if (hit.kind === 'cyrillic' && hit.action === 'edit') { out.push(await checkEnglish(eng, image, hit)); continue }
    if (hit.kind !== 'pilot' || hit.action !== 'review') { out.push(hit); continue }
    const padX = hit.h * 3, padY = hit.h
    const x = Math.max(0, hit.x - padX), y = Math.max(0, hit.y - padY)
    const region = { x, y, w: Math.min(width - x, hit.w + 2 * padX), h: Math.min(height - y, hit.h + 2 * padY) }
    const again = classifyLines(await recognize(worker, image, region, 3, true), image, region, 3).find((h) => h.kind === hit.kind && overlaps(h, hit))
    out.push(again?.action === 'edit' ? { ...again, detail: `${again.detail}, confirmed by close-up OCR` } : hit)
  }
  return out
}

// ---------------------------------------------------------------------------
// Edit planning
// ---------------------------------------------------------------------------

const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

/** Median colour of the 1-px ring just outside a box: the background to paint over with. */
function ringColour(bm, box) {
  const rs = [], gs = [], bs = []
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= bm.width || y >= bm.height) return
    const i = (y * bm.width + x) * 4
    rs.push(bm.data[i]); gs.push(bm.data[i + 1]); bs.push(bm.data[i + 2])
  }
  for (let x = box.x - 1; x <= box.x + box.w; x++) { push(x, box.y - 1); push(x, box.y + box.h) }
  for (let y = box.y; y < box.y + box.h; y++) { push(box.x - 1, y); push(box.x + box.w, y) }
  const med = (a) => a.sort((p, q) => p - q)[a.length >> 1] ?? 255
  return [med(rs), med(gs), med(bs)]
}

/**
 * The letters inside an OCR box: their tight bounds (OCR boxes vary by a pixel
 * or two between passes, so size is measured from the ink itself), their
 * colour (average of the pixels furthest from the background) and weight.
 */
function inkInfo(bm, box, bg) {
  const px = []
  let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1, strong = 0
  for (let y = box.y; y < box.y + box.h; y++) {
    for (let x = box.x; x < box.x + box.w; x++) {
      const i = (y * bm.width + x) * 4
      const c = [bm.data[i], bm.data[i + 1], bm.data[i + 2]]
      const d = Math.abs(c[0] - bg[0]) + Math.abs(c[1] - bg[1]) + Math.abs(c[2] - bg[2])
      px.push({ c, d })
      if (d > 120) strong++
      // letter extent: JPEG blurs the soft top/bottom rows of small text, so
      // a lower threshold than for "strong" ink measures the real cap height
      if (d > 70) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
  }
  px.sort((a, b) => b.d - a.d)
  const top = px.slice(0, Math.max(1, Math.round(px.length * 0.15)))
  const colour = [0, 1, 2].map((k) => Math.round(top.reduce((sum, p) => sum + p.c[k], 0) / top.length))
  if (x1 < 0) return { colour, bold: false, box }
  const tight = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }
  return { colour, bold: strong / (tight.w * tight.h) > 0.4, box: tight }
}

/**
 * Width of the empty background strip right of a box (up to the next ink):
 * replacement text may run into it, since "OneGPS" is wider than the word it replaces.
 */
function freeRight(bm, box, bg) {
  let free = 0
  for (let x = box.x + box.w; x < bm.width && free < box.h * 12 && isBackgroundColumn(bm, box, bg, x); x++) free++
  return free
}

function isBackgroundColumn(bm, box, bg, x) {
  for (let y = box.y; y < box.y + box.h; y++) {
    const i = (y * bm.width + x) * 4
    if (Math.abs(bm.data[i] - bg[0]) + Math.abs(bm.data[i + 1] - bg[1]) + Math.abs(bm.data[i + 2] - bg[2]) > 60) return false
  }
  return true
}

/** True when a row of `box` is non-background across most of its width: a table border or row edge. */
function crossesRule(bm, box, bg) {
  for (let y = box.y; y < box.y + box.h; y++) {
    let ink = 0
    for (let x = box.x; x < box.x + box.w; x++) {
      const i = (y * bm.width + x) * 4
      if (Math.abs(bm.data[i] - bg[0]) + Math.abs(bm.data[i + 1] - bg[1]) + Math.abs(bm.data[i + 2] - bg[2]) > 30) ink++
    }
    if (ink > box.w * 0.8) return true
  }
  return false
}

/**
 * The words that follow a box on its line, up to the next wide gap (a column
 * or the end of the line), and the empty space after them. Shifting that run
 * right makes room for a longer replacement without touching other columns.
 */
function textRunRight(bm, box, bg) {
  const wideGap = Math.round(box.h * 1.5)
  let x = box.x + box.w
  while (x < bm.width && isBackgroundColumn(bm, box, bg, x)) x++
  if (x >= bm.width) return null
  const start = x
  let end = x, gap = 0
  for (; x < bm.width; x++) {
    if (isBackgroundColumn(bm, box, bg, x)) {
      if (++gap >= wideGap) break
    } else {
      gap = 0
      end = x + 1
    }
  }
  let after = 0
  for (let c = end; c < bm.width && isBackgroundColumn(bm, box, bg, c); c++) after++
  return { start, end, after }
}

const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('')

/**
 * The pin of a stacked logo (login pages, the mobile app): a round blue blob
 * centred above a replaced "Pilot" word. The word-level OCR edit replaces only
 * the word, so the pin is turned into the OneGPS badge separately.
 */
function stackedPin(word, components) {
  const centre = word.x + word.w / 2
  return components.find((c) => {
    const aspect = c.w / c.h
    return aspect > 0.6 && aspect < 1.4 && c.n > 0.35 * c.w * c.h &&
      c.h >= word.h * 1.2 && c.h <= word.h * 6 &&
      Math.abs(c.x + c.w / 2 - centre) < word.w * 0.35 &&
      c.y + c.h <= word.y + 1 && word.y - (c.y + c.h) < word.h * 2
  })
}

function planEdits(bm, hits, components) {
  const ops = []
  for (const hit of hits) {
    if (hit.action !== 'edit') continue
    const bg = ringColour(bm, hit)
    if (hit.kind === 'pilot') {
      // OCR boxes can stop a pixel short of the last letter: grow the painted
      // area over ink that touches it (at most a quarter of the line height)
      for (let grown = 0; grown < hit.h * 0.25 && hit.x + hit.w < bm.width && !isBackgroundColumn(bm, hit, bg, hit.x + hit.w); grown++) hit.w++
    }
    // keep a word space before whatever follows
    let maxW = hit.w + Math.max(0, freeRight(bm, hit, bg) - Math.round(hit.h * 0.35))
    if (hit.kind === 'logo') ops.push({ type: 'logo', x: hit.x, y: hit.y, w: hit.w, h: hit.h, maxW, bg: hex(bg) })
    else if (hit.kind === 'pilot') {
      // "OneGPS" needs about 1.5x the width of "Pilot". Inside a sentence the
      // next word follows at once, so the rest of the line is moved right
      // (into the empty space at its end) instead of squeezing the word.
      const need = Math.round(hit.w * (hit.replacement.length / Math.max(1, hit.text.length)) * 1.25)
      // the same word at the same x in other rows is a table column: shifting
      // cells would break the columns, so those are narrowed instead
      const inColumn = hits.some((other) => other !== hit && other.kind === 'pilot' && other.action === 'edit' && Math.abs(other.x - hit.x) <= 3)
      const run = need > maxW && !inColumn && textRunRight(bm, hit, bg)
      if (run) {
        const dx = Math.min(need - maxW, run.after - Math.round(hit.h * 0.5))
        if (dx > 0) {
          // the moved strip includes the descenders below the word box (",", "y", "g")
          const top = Math.max(0, hit.y - Math.round(hit.h * 0.1))
          const bottom = Math.min(bm.height, hit.y + hit.h + Math.round(hit.h * 0.4))
          const strip = { x: run.start, y: top, w: run.end - run.start + dx, h: bottom - top }
          // never move table borders or row edges: cells fall back to narrowing
          if (!crossesRule(bm, strip, bg)) {
            ops.push({ type: 'shift', x: run.start, y: top, w: run.end - run.start, h: bottom - top, dx, bg: hex(bg) })
            maxW += dx
          }
        }
      }
      const ink = inkInfo(bm, hit, bg)
      ops.push({
        type: 'text', x: hit.x, y: hit.y, w: hit.w, h: hit.h, bg: hex(bg),
        // where the letters are: cap height and baseline for the replacement
        tx: ink.box.x, ty: ink.box.y, th: ink.box.h, maxW: maxW - (ink.box.x - hit.x),
        color: hex(ink.colour), bold: ink.bold, text: hit.replacement
      })
      const pin = /^onegps$/i.test(hit.replacement) && stackedPin(hit, components)
      if (pin) {
        // the pin's anti-aliased edge reaches a few pixels past its blue core
        const pad = Math.max(2, Math.round(pin.h * 0.08))
        const box = { x: Math.max(0, pin.x - pad), y: Math.max(0, pin.y - pad), w: pin.w + 2 * pad, h: pin.h + 2 * pad }
        ops.push({ type: 'badge', ...box, bg: hex(ringColour(bm, box)) })
      }
    } else if (hit.kind === 'cyrillic') ops.push({ type: 'pixelate', x: hit.x, y: hit.y, w: hit.w, h: hit.h })
  }
  return ops
}

// ---------------------------------------------------------------------------
// Pixel edits (PowerShell + GDI+)
// ---------------------------------------------------------------------------

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Runs tools/rebrand-images.ps1 for a batch of jobs. Like the importer's resize
 * helper, completion is signalled by a marker file because a PowerShell process
 * holding GDI+ objects can take a long time to exit.
 */
async function applyEdits(jobs) {
  if (process.platform !== 'win32') throw new Error('pixel edits need Windows PowerShell (tools/rebrand-images.ps1)')
  const stamp = `${process.pid}-${Date.now()}`
  const manifestFile = path.join(CACHE_DIR, `manifest-${stamp}.json`)
  const resultsFile = path.join(CACHE_DIR, `results-${stamp}.txt`)
  const markerFile = path.join(CACHE_DIR, `marker-${stamp}.txt`)
  await writeFile(manifestFile, JSON.stringify({ quality: JPEG_QUALITY, results: resultsFile, marker: markerFile, jobs }), 'utf8')

  let stderr = ''
  const child = execFile(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', EDIT_SCRIPT, '-Manifest', manifestFile],
    { windowsHide: true },
    (error, _stdout, err) => { if (error) stderr = err || error.message }
  )
  const deadline = Date.now() + 15 * 60 * 1000
  while (!existsSync(markerFile)) {
    if (Date.now() > deadline || (child.exitCode !== null && !existsSync(markerFile))) {
      await sleep(500)
      if (existsSync(markerFile)) break
      throw new Error(`image edit batch failed: ${stderr || 'no result'}`)
    }
    await sleep(250)
  }
  child.kill()
  // Windows PowerShell 5.1 writes UTF-8 with a byte-order mark
  const lines = (await readFile(resultsFile, 'utf8')).replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean)
  for (const f of [manifestFile, resultsFile, markerFile]) await rm(f, { force: true })
  return new Map(lines.map((line) => {
    const [file, status, ...rest] = line.split('|')
    return [file, status === 'ok' ? null : rest.join('|') || status]
  }))
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

async function saveCrop(image, hit, name) {
  const pad = Math.round(Math.max(hit.h, 8) * 1.5)
  const x = Math.max(0, hit.x - pad), y = Math.max(0, hit.y - pad)
  const w = Math.min(image.bitmap.width - x, hit.w + 2 * pad)
  const h = Math.min(image.bitmap.height - y, hit.h + 2 * pad)
  const crop = image.clone().crop({ x, y, w, h })
  if (crop.bitmap.width < 240) crop.scale({ f: 240 / crop.bitmap.width, mode: ResizeStrategy.NEAREST_NEIGHBOR })
  await crop.write(path.join(CROP_DIR, name))
  return `crops/${name}`
}

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Low-confidence Cyrillic, one row per image: mostly map labels and OCR noise. */
function cyrillicSection(rows) {
  const perFile = new Map()
  for (const r of rows) perFile.set(r.file, [...(perFile.get(r.file) ?? []), r])
  const sorted = [...perFile].sort((a, b) => b[1].length - a[1].length)
  return `
    <h2>Screenshots to retake: Cyrillic text left <small>(${rows.length} words in ${sorted.length} images)</small></h2>
    <p>Low-confidence Cyrillic, not edited: mostly Russian map labels and demo data, plus some OCR noise. Worst first; these are the candidates for new screenshots on local maps.</p>
    ${sorted.length ? `<table><tr><th>Image</th><th>Words</th><th>Examples</th></tr>
    ${sorted.map(([file, list]) => `<tr><td><a href="${escapeHtml(list[0].url)}">${escapeHtml(file)}</a></td><td>${list.length}</td>
      <td>${escapeHtml(list.slice(0, 8).map((r) => r.detail.replace(/^OCR /, '')).join(', '))}</td></tr>`).join('')}</table>` : '<p>None.</p>'}`
}

async function writeReport(entries, summary) {
  const label = { logo: 'Logo', pilot: '"Pilot" text', cyrillic: 'Cyrillic text' }
  const section = (title, rows) => `
    <h2>${title} <small>(${rows.length})</small></h2>
    ${rows.length ? `<table><tr><th>Image</th><th>Type</th><th>Detail</th><th>Before</th><th>After</th></tr>
    ${rows.map((r) => `<tr><td><a href="${escapeHtml(r.url)}">${escapeHtml(r.file)}</a></td><td>${label[r.kind]}</td><td>${escapeHtml(r.detail)}</td>
      <td><img src="${r.before}"></td><td>${r.after ? `<img src="${r.after}">` : '—'}</td></tr>`).join('')}</table>` : '<p>None.</p>'}`
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>User Guide screenshot rebrand report</title>
<style>body{font:14px system-ui,sans-serif;margin:2rem;color:#111}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ddd;padding:6px;vertical-align:top;text-align:left}img{max-width:320px;image-rendering:pixelated}small{color:#666}</style></head><body>
<h1>User Guide screenshot rebrand report</h1>
<p>${escapeHtml(summary)}</p>
${section('Needs review (not edited)', entries.filter((e) => e.action === 'review' && e.kind !== 'cyrillic'))}
${cyrillicSection(entries.filter((e) => e.action === 'review' && e.kind === 'cyrillic'))}
${section(DRY_RUN ? 'Would be edited (dry run)' : 'Edited', entries.filter((e) => e.action === 'edit'))}
</body></html>`
  await writeFile(path.join(CACHE_DIR, 'report.html'), html, 'utf8')
  await writeFile(path.join(CACHE_DIR, 'report.json'), JSON.stringify(entries, null, 1), 'utf8')
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const tessdata = path.join(CACHE_DIR, 'tessdata')

async function startWorker(langs = ['eng', 'rus']) {
  // Language data is downloaded once (tessdata CDN) and cached next to the
  // report; Tesseract only writes that cache into an existing folder.
  await mkdir(tessdata, { recursive: true })
  const worker = await createWorker(langs, 1, { cachePath: tessdata })
  await worker.setParameters({ tessedit_pageseg_mode: '11' }) // sparse text: UI screenshots
  return worker
}

/** Scans `files` in this process (one OCR worker); `onDone` is called per image. */
async function scanFiles(files, onDone) {
  const worker = USE_OCR && files.length ? { main: await startWorker(), eng: await startWorker(['eng']) } : null
  const entries = []
  const jobs = []
  const scanned = []
  for (const { file, hash } of files) {
    try {
      const image = await Jimp.read(path.join(ASSET_DIR, file))
      const bm = image.bitmap
      const g = { w: bm.width, h: bm.height, px: new Float32Array(bm.width * bm.height) }
      for (let p = 0; p < g.px.length; p++) g.px[p] = lum(bm.data, p * 4)

      const components = blueComponents(bm)
      const hits = detectLogos(bm, g, components)
      if (worker) {
        // OCR reads the logo's word mark too; the logo edit already covers it.
        for (const hit of await ocrImage(worker, image, hash)) if (!hits.some((h) => h.kind === 'logo' && overlaps(h, hit))) hits.push(hit)
      }
      const ops = planEdits(bm, hits, components)
      let i = 0
      for (const hit of hits) {
        const id = `${file.replace(/\.[^.]+$/, '')}-${i++}`
        entries.push({
          file,
          url: `../../../public/docs-assets/images/${file}`,
          kind: hit.kind,
          action: hit.action,
          box: { x: hit.x, y: hit.y, w: hit.w, h: hit.h },
          detail: hit.detail,
          id,
          // low-confidence Cyrillic is listed per image (maps hold hundreds), without crops
          before: hit.kind === 'cyrillic' && hit.action === 'review' ? null : await saveCrop(image, hit, `${id}-before.png`)
        })
      }
      if (ops.length) jobs.push({ file: path.join(ASSET_DIR, file), name: file, ops })
      scanned.push([file, { hash, edited: ops.length > 0 }])
    } catch (error) {
      console.warn(`  ! ${file}: ${error.message}`)
    }
    onDone()
  }
  if (worker) await Promise.all([worker.main.terminate(), worker.eng.terminate()])
  return { entries, jobs, scanned }
}

/**
 * Child-process mode (`--shard=i/n`). Image decoding, upscaling and logo
 * matching are CPU-bound JavaScript on the main thread, so a single process
 * with many OCR workers is limited by that one thread; separate processes
 * scale across cores instead.
 */
async function runShard() {
  const [index, count] = String(args.get('shard')).split('/').map(Number)
  const all = JSON.parse(await readFile(path.join(CACHE_DIR, 'shard-files.json'), 'utf8'))
  const result = await scanFiles(all.filter((_, i) => i % count === index), () => process.stdout.write('.'))
  await writeFile(path.join(CACHE_DIR, `shard-${index}.json`), JSON.stringify(result), 'utf8')
}

async function scanInShards(files) {
  const count = Math.max(1, Math.min(10, os.cpus().length - 2, Math.ceil(files.length / 20)))
  if (count === 1 || !USE_OCR) {
    let done = 0
    return scanFiles(files, () => { if (++done % 50 === 0) console.log(`  ${done}/${files.length} scanned`) })
  }
  // fill the language-data cache once, before the shards start
  await (await startWorker()).terminate()
  await writeFile(path.join(CACHE_DIR, 'shard-files.json'), JSON.stringify(files), 'utf8')

  let done = 0
  const started = Date.now()
  const self = fileURLToPath(import.meta.url)
  await Promise.all(Array.from({ length: count }, (_, index) => new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [self, `--shard=${index}/${count}`], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] })
    child.stdout.on('data', (chunk) => {
      for (const c of chunk.toString()) {
        if (c !== '.') continue
        if (++done % 100 === 0 || done === files.length) {
          const left = ((Date.now() - started) / done) * (files.length - done)
          console.log(`  ${done}/${files.length} scanned, ~${Math.round(left / 60000)} min left`)
        }
      }
    })
    // Tesseract prints informational notices on stderr; only real errors matter
    child.stderr.on('data', (chunk) => {
      for (const line of chunk.toString().split(/\r?\n/)) {
        if (line && !/Estimating resolution|Line cannot be recognized|Image too small to scale|Detected \d+ diacritics/.test(line)) console.warn(`  [${index}] ${line}`)
      }
    })
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`scan process ${index} exited with ${code}`))))
  })))

  const merged = { entries: [], jobs: [], scanned: [] }
  for (let index = 0; index < count; index++) {
    const file = path.join(CACHE_DIR, `shard-${index}.json`)
    const part = JSON.parse(await readFile(file, 'utf8'))
    for (const key of Object.keys(merged)) merged[key].push(...part[key])
    await rm(file, { force: true })
  }
  await rm(path.join(CACHE_DIR, 'shard-files.json'), { force: true })
  return merged
}

async function main() {
  await mkdir(OCR_CACHE_DIR, { recursive: true })
  await rm(CROP_DIR, { recursive: true, force: true })
  await mkdir(CROP_DIR, { recursive: true })

  let state = { rules: RULES_VERSION, files: {} }
  if (!IGNORE_CACHE && existsSync(STATE_FILE)) {
    const saved = JSON.parse(await readFile(STATE_FILE, 'utf8'))
    if (saved.rules === RULES_VERSION) state = saved
  }

  const all = (await readdir(ASSET_DIR)).filter((f) => /\.(jpe?g|png)$/i.test(f))
  const files = []
  for (const file of all) {
    if (ONLY && !ONLY.has(file)) continue
    const hash = createHash('sha1').update(await readFile(path.join(ASSET_DIR, file))).digest('hex')
    if (!ONLY && state.files[file] === hash) continue
    files.push({ file, hash })
  }
  console.log(`${files.length} of ${all.length} screenshots to scan${DRY_RUN ? ' (dry run)' : ''}${USE_OCR ? '' : ', OCR off'}`)

  const { entries, jobs, scanned: scannedList } = await scanInShards(files)
  entries.sort((a, b) => a.id.localeCompare(b.id))
  const scanned = new Map(scannedList)

  let failed = 0
  if (!DRY_RUN && jobs.length) {
    for (let i = 0; i < jobs.length; i += 100) {
      const batch = jobs.slice(i, i + 100)
      const results = await applyEdits(batch)
      for (const job of batch) {
        const error = results.get(job.name)
        if (error !== null) {
          failed++
          console.warn(`  ! ${job.name}: ${error ?? 'no result'}`)
          scanned.delete(job.name)
        }
      }
      console.log(`  edited ${Math.min(i + 100, jobs.length)}/${jobs.length}`)
    }
    for (const e of entries.filter((x) => x.action === 'edit' && scanned.has(x.file))) {
      const image = await Jimp.read(path.join(ASSET_DIR, e.file))
      e.after = await saveCrop(image, { ...e.box }, `${e.id}-after.png`)
    }
  }

  if (!DRY_RUN) {
    for (const [file, info] of scanned) {
      // store the hash of the file as it is now (after editing), so it is not rescanned
      state.files[file] = info.edited
        ? createHash('sha1').update(await readFile(path.join(ASSET_DIR, file))).digest('hex')
        : info.hash
    }
    await writeFile(STATE_FILE, JSON.stringify(state), 'utf8')
  }

  const count = (kind, action) => entries.filter((e) => e.kind === kind && e.action === action).length
  const summary = `${files.length} screenshots scanned. ${DRY_RUN ? 'Would edit' : 'Edited'}: ${count('logo', 'edit')} logos, ` +
    `${count('pilot', 'edit')} "Pilot" words, ${count('cyrillic', 'edit')} Cyrillic words in ${jobs.length} images` +
    `${failed ? ` (${failed} failed)` : ''}. Needs review: ${count('logo', 'review')} logos, ${count('pilot', 'review')} "Pilot" words, ` +
    `${count('cyrillic', 'review')} Cyrillic words.`
  await writeReport(entries, summary)
  console.log(summary)
  console.log(`Report: ${path.join(CACHE_DIR, 'report.html')}`)
  if (failed) process.exitCode = 1
}

;(args.has('shard') ? runShard() : main()).catch((error) => {
  console.error(error)
  process.exitCode = 1
})
