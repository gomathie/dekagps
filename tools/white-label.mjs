/**
 * tools/white-label.mjs
 *
 * The white-label rules for source-brand text, shared by the docs importer
 * (page copy, slugs, file names) and tools/rebrand-images.mjs (text read from
 * screenshots by OCR), so both produce the same replacement for the same term.
 */

/**
 * Brand replacement. Order matters: the specific company name first.
 * `pilot` (lower case) also appears in page and asset file names, which is why
 * slugs are derived after this replacement.
 */
export const BRAND_REPLACEMENTS = [
  [/\bPilot\s+GPS\s+Africa\b/g, 'OneGPS'],
  [/\bPILOT\s+GPS\b/g, 'OneGPS'],
  [/\bPILOT\b/g, 'OneGPS'],
  [/\bPilot\b/g, 'OneGPS'],
  [/\bpilot\b/g, 'OneGPS']
]

/**
 * Source-vendor URL and identifier text must not leak into the white-label docs.
 * These replacements run only on protected URL-like tokens, before normal brand
 * replacement resumes on the surrounding text.
 */
export const SOURCE_URL_REPLACEMENTS = [
  [/\b(?:gps\.)?naviafri\.com\b/gi, 'onegps.africa'],
  [/\bdocs\.pilot-gps\.africa\b/gi, 'onegps.africa'],
  [/\b([a-z0-9-]+)\.pilot-gps\.(?:africa|com|ru)\b/gi, 'onegps.africa'],
  [/\b(?:www\.)?pilot-gps\.(?:africa|com|ru)\b/gi, 'onegps.africa'],
  [/\bpilot-telematics\.com\b/gi, 'onegps.africa'],
  [/\bgithub\.com\/pilot-telematics\/pilot_extensions\b/gi, 'onegps.africa'],
  [/\bcom\.pilot\./gi, 'com.onegps.'],
  [/\bcom\.octys\.pilottracker\b/gi, 'com.onegps.tracker'],
  [/\bitunes\.apple\.com\/us\/app\/pilot\b/gi, 'itunes.apple.com/us/app/onegps'],
  [/\bru\.octys\.pilot(?:or|tracker)?\b/gi, 'com.onegps.mobile'],
  // any other host or dotted name under `pilot.` (pilot.falcon, pilot.geos.kz)
  [/\bpilot(?:\.[a-z0-9-]+)+/gi, 'onegps.africa']
]

/**
 * Addresses at source-vendor domains belong to the vendor's staff and accounts.
 * Keeping the local part would invent OneGPS addresses that do not exist, so
 * every one becomes the OneGPS support address. Runs before URL masking,
 * which would otherwise protect the domain without its local part.
 */
const SOURCE_EMAIL = /[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)*(?:pilot|naviafri)[A-Za-z0-9-]*(?:\.[A-Za-z0-9-]+)*/gi
export const SUPPORT_EMAIL = 'support@onegps.africa'

export const SOURCE_IDENTIFIER_REPLACEMENTS = [
  [/\bcopilotDoor\b/gi, 'doorControl'],
  [/\busername_from_PILOT\b/gi, 'username_from_ONEGPS'],
  [/\bpassword_from_PILOT\b/gi, 'password_from_ONEGPS'],
  [/\bPilotGpsBot\b/g, 'OneGPSBot'],
  [/\bPilotAfricaBot\b/g, 'OneGPSAfricaBot'],
  [/\bPilotBot\b/g, 'OneGPSBot'],
  [/\bPilotTracker\b/g, 'OneGPS Tracker'],
  [/\bksa_pilot_bot\b/gi, 'onegps_bot'],
  [/\bpilot2285_bot\b/gi, 'onegps_bot'],
  [/\bpilot_map_url\b/gi, 'onegps_map_url'],
  [/\bpilot_task_id\b/gi, 'onegps_task_id'],
  [/\bpilot_extensions\b/gi, 'onegps_extensions'],
  [/\blanguages_pilot_edit\b/gi, 'languages_onegps_edit'],
  [/\bget_waybill_for_pilot\b/gi, 'get_waybill'],
  [/\b_waybill_for_pilot\b/gi, '_waybill'],
  [/\bpilot-swagger\b/gi, 'onegps-swagger'],
  [/\bpilot-gps\b/gi, 'onegps'],
  [/\bpilotgps\b/gi, 'onegps']
]

/**
 * URLs, hosts and dotted identifiers are protected from the generic word pass:
 * applying the word-level brand rules inside them turns `pilot-gps.com` into
 * the nonsense `OneGPS-gps.com`. Source-vendor URL tokens are then explicitly
 * white-labeled by `whiteLabelProtectedToken()`.
 */
export const URL_LIKE = /(?:[A-Za-z][A-Za-z0-9+.-]*:\/\/|www\.)[^\s"'<>()]+|[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g

export function whiteLabelProtectedToken(value) {
  let out = value
  for (const [pattern, replacement] of SOURCE_URL_REPLACEMENTS) {
    out = out.replace(pattern, replacement)
  }
  return out
}

export function whiteLabelIdentifiers(value) {
  let out = value
  for (const [pattern, replacement] of SOURCE_IDENTIFIER_REPLACEMENTS) {
    out = out.replace(pattern, replacement)
  }
  return out
    .replace(/(?:[a-z0-9-]+\.)?<server_address>/gi, 'onegps.africa')
    .replace(/\bserver_address\b/gi, 'onegps.africa')
}

export function brandify(value) {
  if (!value) return value

  const protectedTokens = []
  const marker = '\u0000'
  const masked = value.replace(SOURCE_EMAIL, SUPPORT_EMAIL).replace(URL_LIKE, (token) => {
    protectedTokens.push(token)
    return `${marker}${protectedTokens.length - 1}${marker}`
  })

  let out = masked
  for (const [pattern, replacement] of BRAND_REPLACEMENTS) {
    out = out.replace(pattern, replacement)
  }

  return whiteLabelIdentifiers(
    out.replace(/\u0000(\d+)\u0000/g, (match, index) => whiteLabelProtectedToken(protectedTokens[Number(index)]))
  )
}

/**
 * Slug/file-name variant of `brandify`. `\b` does not match between `_` and a
 * letter, so identifiers such as `pilot_tracker` or `what_s_new_in_pilot_7_10`
 * (file names, link targets, image names) need their own pass.
 *
 * Compound identifiers are normalized by the explicit identifier rules above
 * so source-brand text cannot survive inside code examples or configuration.
 */
export function brandifyToken(value) {
  return brandify(value.replace(/(^|[^A-Za-z0-9])(pilot)(?=[^A-Za-z0-9]|$)/gi, (match, prefix) => prefix + 'OneGPS'))
}

/** Calls visit for every string in a JSON-like value (used by the API import and check). */
export function visitStrings(value, visit) {
  if (typeof value === 'string') visit(value)
  else if (Array.isArray(value)) value.forEach((child) => visitStrings(child, visit))
  else if (value && typeof value === 'object') Object.values(value).forEach((child) => visitStrings(child, visit))
}
