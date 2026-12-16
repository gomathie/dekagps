<script setup>
/**
 * Home page hero: the pitch on the left and, on the right, an illustrative
 * OneGPS fleet view. Vehicles drive along the drawn roads (GSAP MotionPath, so
 * they turn with the road), the selected unit leaves a trail, and the unit
 * card and event feed update like a live session. The scene is decorative
 * (aria-hidden); with reduced motion it stays still.
 */
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { Fuel, MapPinned, Minus, Plus, Search, Webhook } from '@lucide/vue'

gsap.registerPlugin(MotionPathPlugin)

const scene = ref(null)
const trail = ref(null)

const units = ref([
  { id: 'a', plate: 'GR 2451-22', place: 'Ring Road Central', status: 'moving', speed: 52 },
  { id: 'b', plate: 'GT 8830-21', place: 'Spintex Road', status: 'moving', speed: 64 },
  { id: 'c', plate: 'GE 1174-23', place: 'N1 Highway', status: 'moving', speed: 71 },
  { id: 'd', plate: 'AS 5520-20', place: 'Tema Port depot', status: 'idle', speed: 0 }
])
const fuel = ref(68.4)
const odometer = ref(48213.6)

const events = [
  { tone: 'gold', text: 'GR 2451-22 entered geofence', meta: 'Ring Road Central' },
  { tone: 'red', text: 'Harsh braking detected', meta: 'GT 8830-21 · Spintex Road' },
  { tone: 'green', text: 'Ignition on', meta: 'GE 1174-23 · N1 Highway' },
  { tone: 'gold', text: 'Idle for 12 min', meta: 'AS 5520-20 · Tema Port depot' }
]
const eventIndex = ref(0)

// City blocks for the map, from a fixed seed so every visit draws the same city.
let seed = 11
const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280
const blocks = []
for (let y = 8; y < 330; y += 38) {
  for (let x = 6; x < 600; x += 44) {
    const r = random()
    if (r < 0.1) continue
    blocks.push({ x: x + random() * 4, y: y + random() * 4, w: 32 + random() * 6, h: 27 + random() * 5, park: r > 0.93 })
  }
}

let context
let ticker
let feed

onMounted(() => {
  ticker = window.setInterval(() => {
    for (const unit of units.value) {
      if (unit.status !== 'moving') continue
      unit.speed = Math.round(Math.min(82, Math.max(34, unit.speed + (Math.random() * 8 - 4))))
    }
    fuel.value = Math.max(20, fuel.value - 0.02)
    odometer.value += units.value[0].speed / 3600
  }, 1000)
  feed = window.setInterval(() => { eventIndex.value = (eventIndex.value + 1) % events.length }, 3800)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  context = gsap.context(() => {
    const path = (id) => ({ path: id, align: id, autoRotate: true, alignOrigin: [0.5, 0.5] })
    const length = trail.value.getTotalLength()
    trail.value.style.strokeDasharray = `${length} ${length}`

    if (reduced) {
      gsap.set('.unit-a', { motionPath: { ...path('#road-ring'), start: 0.3, end: 0.3 } })
      gsap.set('.unit-b', { motionPath: { ...path('#road-spintex'), start: 0.55, end: 0.55 } })
      gsap.set('.unit-c', { motionPath: { ...path('#road-n1'), start: 0.4, end: 0.4 } })
      trail.value.style.strokeDashoffset = length * 0.7
      window.clearInterval(feed)
      window.clearInterval(ticker)
      return
    }

    gsap.to('.unit-a', {
      motionPath: path('#road-ring'),
      duration: 34,
      ease: 'none',
      repeat: -1,
      onUpdate() { trail.value.style.strokeDashoffset = length * (1 - this.progress()) }
    })
    // Through traffic enters and leaves the map instead of turning back.
    const drive = (selector, road, duration, delay) =>
      gsap.timeline({ repeat: -1, delay })
        .fromTo(selector, { opacity: 0 }, { opacity: 1, duration: 0.6 })
        .to(selector, { motionPath: path(road), duration, ease: 'none' }, 0)
        .to(selector, { opacity: 0, duration: 0.6 }, duration - 0.6)
    drive('.unit-b', '#road-spintex', 18, 0)
    drive('.unit-c', '#road-n1', 22, 3)
    gsap.to('.geofence-ring', { attr: { r: 40 }, opacity: 0, duration: 2.4, repeat: -1, ease: 'sine.out' })
    gsap.to('.unit-d .unit-halo', { scale: 1.8, opacity: 0, duration: 1.8, repeat: -1, transformOrigin: 'center', ease: 'sine.out' })
  }, scene.value)
})

onUnmounted(() => {
  window.clearInterval(ticker)
  window.clearInterval(feed)
  context?.revert()
})
</script>

<template>
  <header class="hero">
    <div class="container hero-grid">
      <div class="hero-copy" v-reveal>
        <p class="hero-eyebrow">OneGPS telematics platform</p>
        <h1>Clarity for every mile your business moves.</h1>
        <p class="hero-subtitle">
          Track assets in real time, reduce operating costs, and turn fleet data into confident decisions
          with one connected platform.
        </p>
        <div class="hero-actions">
          <router-link to="/book-a-demo" class="btn-primary">Book a Demo <i class="fas fa-arrow-right" aria-hidden="true"></i></router-link>
          <router-link to="/services" class="btn-ghost">Explore solutions <i class="fas fa-arrow-right" aria-hidden="true"></i></router-link>
        </div>
        <ul class="hero-points">
          <li><MapPinned :size="18" aria-hidden="true" /> Real-time GPS tracking</li>
          <li><Fuel :size="18" aria-hidden="true" /> Fuel &amp; CAN bus data</li>
          <li><Webhook :size="18" aria-hidden="true" /> Open REST API</li>
        </ul>
      </div>

      <div ref="scene" class="hero-visual" aria-hidden="true">
        <div class="app-window">
          <div class="app-bar">
            <span class="app-brand"><b>O</b> Fleet overview</span>
            <span class="app-search"><Search :size="13" /> Search units, drivers, places</span>
            <span class="app-live"><i></i> Live</span>
          </div>

          <div class="app-body">
            <aside class="app-list">
              <p class="app-list__title">Units <span>{{ units.length }}</span></p>
              <div
                v-for="unit in units"
                :key="unit.id"
                class="app-unit"
                :class="{ 'is-selected': unit.id === 'a' }"
              >
                <i class="status-dot" :class="`is-${unit.status}`"></i>
                <div>
                  <strong>{{ unit.plate }}</strong>
                  <span>{{ unit.place }}</span>
                </div>
                <em>{{ unit.status === 'moving' ? `${unit.speed} km/h` : 'Idle' }}</em>
              </div>
            </aside>

            <div class="app-map">
              <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
                <rect width="600" height="400" fill="#0a2238" />
                <rect
                  v-for="(block, index) in blocks"
                  :key="index"
                  :x="block.x"
                  :y="block.y"
                  :width="block.w"
                  :height="block.h"
                  rx="3"
                  :fill="block.park ? '#0e3532' : '#0f2c48'"
                />
                <path class="map-water" d="M0 338 C 90 326 170 352 280 340 S 460 306 600 322 L600 400 L0 400 Z" />
                <text class="map-water-label" x="300" y="378">Gulf of Guinea</text>

                <g class="map-minor">
                  <path d="M118 0 V330 M222 0 V335 M412 0 V318 M508 0 V312" />
                  <path d="M0 100 H600 M0 252 H600" />
                </g>
                <g class="map-roads">
                  <path id="road-ring" d="M110 96 C 170 46 330 40 392 98 S 424 244 352 292 S 160 320 118 262 S 80 136 110 96" />
                  <path id="road-spintex" d="M-20 196 C 110 206 198 158 300 150 S 470 128 620 140" />
                  <path id="road-n1" d="M-20 118 C 140 126 238 236 352 258 S 520 290 620 284" />
                  <path id="road-liberation" d="M300 -10 V 112 C 300 168 332 190 384 208 L 620 286" />
                </g>
                <g class="map-road-names">
                  <text><textPath href="#road-ring" startOffset="6%">Ring Road</textPath></text>
                  <text><textPath href="#road-spintex" startOffset="40%">Spintex Road</textPath></text>
                  <text><textPath href="#road-n1" startOffset="24%">N1 Highway</textPath></text>
                  <text><textPath href="#road-liberation" startOffset="30%">Liberation Rd</textPath></text>
                </g>

                <path ref="trail" class="map-trail" d="M110 96 C 170 46 330 40 392 98 S 424 244 352 292 S 160 320 118 262 S 80 136 110 96" />

                <g class="geofence">
                  <circle class="geofence-ring" cx="196" cy="318" r="24" />
                  <circle cx="196" cy="318" r="24" />
                  <text x="196" y="354">Tema Port depot</text>
                </g>

                <g class="unit unit-d" transform="translate(192 322)">
                  <circle class="unit-halo" r="9" />
                  <circle class="unit-dot" r="6" />
                </g>
                <g class="unit unit-b">
                  <circle class="unit-dot" r="6" />
                  <path class="unit-arrow" d="M-2.6 -3 L3.6 0 L-2.6 3 Z" />
                </g>
                <g class="unit unit-c">
                  <circle class="unit-dot" r="6" />
                  <path class="unit-arrow" d="M-2.6 -3 L3.6 0 L-2.6 3 Z" />
                </g>
                <g class="unit unit-a is-selected">
                  <circle class="unit-ring" r="11" />
                  <circle class="unit-dot" r="7" />
                  <path class="unit-arrow" d="M-3 -3.4 L4.2 0 L-3 3.4 Z" />
                </g>
              </svg>

              <div class="unit-card">
                <p class="unit-card__plate"><i class="status-dot is-moving"></i> {{ units[0].plate }}</p>
                <dl>
                  <div><dt>Speed</dt><dd>{{ units[0].speed }} <small>km/h</small></dd></div>
                  <div><dt>Fuel</dt><dd>{{ fuel.toFixed(1) }} <small>%</small></dd></div>
                  <div><dt>Ignition</dt><dd class="is-on">On</dd></div>
                  <div><dt>Odometer</dt><dd>{{ odometer.toFixed(1) }} <small>km</small></dd></div>
                </dl>
              </div>

              <Transition name="event" mode="out-in">
                <div :key="eventIndex" class="event-toast">
                  <i :class="`tone-${events[eventIndex].tone}`"></i>
                  <div>
                    <strong>{{ events[eventIndex].text }}</strong>
                    <span>{{ events[eventIndex].meta }}</span>
                  </div>
                </div>
              </Transition>

              <div class="map-zoom"><span><Plus :size="13" /></span><span><Minus :size="13" /></span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 8.5rem 0 5rem;
  background:
    radial-gradient(900px 520px at 78% 30%, rgba(230, 172, 3, 0.1), transparent 60%),
    radial-gradient(700px 500px at 0% 100%, rgba(40, 110, 170, 0.14), transparent 60%),
    linear-gradient(180deg, #00172d 0%, #001226 100%);
}

/* A faint survey grid behind the content, fading towards the bottom. */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: linear-gradient(180deg, #000 0%, transparent 85%);
  pointer-events: none;
}

.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 3.5rem;
  align-items: center;
  max-width: 1240px;
  padding: 0 1.5rem;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1.4rem;
  color: var(--accent-gold);
  font-family: var(--font-heading);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.hero-eyebrow::before {
  content: '';
  width: 28px;
  height: 2px;
  background: var(--accent-gold);
}

.hero-copy h1 {
  margin-bottom: 1.4rem;
  color: #fff;
  font-size: clamp(2.4rem, 4.2vw, 3.7rem);
  line-height: 1.06;
  letter-spacing: -0.01em;
}

.hero-subtitle {
  max-width: 540px;
  color: var(--text-secondary);
  font-size: 1.1rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  margin-top: 2.25rem;
}

.btn-ghost {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.2rem;
  border-bottom: 2px solid rgba(255, 255, 255, 0.85);
  color: #fff;
  font-family: var(--font-heading);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: var(--transition-fast);
}

/* Extends the tap area to 44px without moving the underline. */
.btn-ghost::before {
  content: "";
  position: absolute;
  inset: -10px -6px;
}

.btn-ghost:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold);
}

.hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
  margin: 2.75rem 0 0;
  padding: 1.5rem 0 0;
  border-top: 1px solid var(--border-light);
  list-style: none;
}

.hero-points li {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.hero-points svg {
  color: var(--accent-gold);
}

/* ── Product window ── */
.app-window {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  background: #071a2e;
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(230, 172, 3, 0.06);
  font-family: var(--font-body);
}

.app-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  background: #061628;
  font-size: 0.72rem;
}

.app-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #fff;
  font-family: var(--font-heading);
  font-weight: 600;
}

.app-brand b {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: var(--accent-gold);
  color: #00172d;
  font-size: 0.7rem;
}

.app-search {
  display: inline-flex;
  flex: 1;
  align-items: center;
  gap: 0.45rem;
  max-width: 260px;
  padding: 0.35rem 0.7rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  color: var(--text-muted);
}

.app-live {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-left: auto;
  color: #6fdc9b;
  font-weight: 600;
}

.app-live i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4fd18b;
  box-shadow: 0 0 0 0 rgba(79, 209, 139, 0.6);
  animation: live-pulse 2s infinite;
}

.app-body {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  height: 400px;
}

.app-list {
  padding: 0.9rem 0.6rem;
  border-right: 1px solid rgba(255, 255, 255, 0.07);
  background: #071a2e;
}

.app-list__title {
  display: flex;
  justify-content: space-between;
  margin: 0 0.4rem 0.6rem;
  color: var(--text-muted);
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.app-unit {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.55rem;
  align-items: center;
  margin-bottom: 0.25rem;
  padding: 0.55rem 0.5rem;
  border-radius: 7px;
  font-size: 0.7rem;
}

.app-unit.is-selected {
  background: rgba(230, 172, 3, 0.1);
  box-shadow: 0 0 0 1px rgba(230, 172, 3, 0.55);
}

.app-unit strong {
  display: block;
  color: #fff;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.app-unit span {
  display: block;
  overflow: hidden;
  color: var(--text-muted);
  font-size: 0.64rem;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.app-unit em {
  color: var(--text-secondary);
  font-size: 0.64rem;
  font-style: normal;
  font-variant-numeric: tabular-nums;
}

.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.status-dot.is-moving { background: #4fd18b; }
.status-dot.is-idle { background: var(--accent-gold); }

/* ── Map ── */
.app-map {
  position: relative;
  overflow: hidden;
}

.app-map svg {
  display: block;
  width: 100%;
  height: 100%;
}

.map-water { fill: #08304d; }
.map-water-label { fill: rgba(160, 205, 235, 0.35); font-size: 9px; font-style: italic; letter-spacing: 0.08em; }

.map-minor path {
  fill: none;
  stroke: #163a5c;
  stroke-width: 3;
}

.map-roads path {
  fill: none;
  stroke: #2a527a;
  stroke-width: 6;
  stroke-linecap: round;
  stroke-linejoin: round;
  paint-order: stroke;
  filter: drop-shadow(0 0 0.6px #061628);
}

.map-road-names text {
  fill: rgba(220, 235, 245, 0.55);
  font-size: 7.5px;
  letter-spacing: 0.06em;
  dominant-baseline: central;
}

.map-trail {
  fill: none;
  stroke: var(--accent-gold);
  stroke-width: 3;
  stroke-linecap: round;
  opacity: 0.9;
}

.geofence circle {
  fill: rgba(230, 172, 3, 0.07);
  stroke: var(--accent-gold);
  stroke-width: 1.2;
  stroke-dasharray: 4 3;
}

.geofence .geofence-ring {
  fill: none;
  stroke-dasharray: none;
  opacity: 0.6;
}

.geofence text {
  fill: var(--accent-gold);
  font-size: 8px;
  font-weight: 600;
  text-anchor: middle;
}

.unit-dot {
  fill: #e8eef4;
  stroke: #061628;
  stroke-width: 2;
}

.unit-arrow { fill: #061628; }

.unit-a .unit-dot { fill: var(--accent-gold); }
.unit-a .unit-ring { fill: rgba(230, 172, 3, 0.22); stroke: rgba(230, 172, 3, 0.55); stroke-width: 1; }
.unit-d .unit-dot { fill: var(--accent-gold); }
.unit-d .unit-halo { fill: rgba(230, 172, 3, 0.4); }

.unit-card {
  position: absolute;
  bottom: 0.9rem;
  right: 0.9rem;
  width: 190px;
  padding: 0.8rem 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(6, 22, 40, 0.9);
  backdrop-filter: blur(8px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
}

.unit-card__plate {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.65rem;
  color: #fff;
  font-size: 0.76rem;
  font-weight: 600;
}

.unit-card dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem 0.75rem;
  margin: 0;
}

.unit-card dt {
  color: var(--text-muted);
  font-size: 0.6rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.unit-card dd {
  margin: 0.1rem 0 0;
  color: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.unit-card dd small {
  color: var(--text-muted);
  font-size: 0.6rem;
  font-weight: 400;
}

.unit-card dd.is-on { color: #6fdc9b; }

.event-toast {
  position: absolute;
  left: 0.9rem;
  top: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  max-width: 250px;
  padding: 0.6rem 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(6, 22, 40, 0.92);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
  font-size: 0.7rem;
}

.event-toast > i {
  flex: 0 0 8px;
  height: 8px;
  border-radius: 50%;
}

.tone-gold { background: var(--accent-gold); }
.tone-red { background: #ef6b6b; }
.tone-green { background: #4fd18b; }

.event-toast strong {
  display: block;
  color: #fff;
  font-weight: 600;
}

.event-toast span {
  color: var(--text-muted);
  font-size: 0.64rem;
}

.event-enter-active,
.event-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.event-enter-from { opacity: 0; transform: translateY(8px); }
.event-leave-to { opacity: 0; transform: translateY(-6px); }

.map-zoom {
  position: absolute;
  right: 0.9rem;
  top: 0.9rem;
  display: grid;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 7px;
  background: rgba(6, 22, 40, 0.9);
}

.map-zoom span {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  color: var(--text-secondary);
}

.map-zoom span + span { border-top: 1px solid rgba(255, 255, 255, 0.08); }

@keyframes live-pulse {
  70% { box-shadow: 0 0 0 7px rgba(79, 209, 139, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 209, 139, 0); }
}

@media (max-width: 1100px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 3rem;
  }

  .hero-copy { max-width: 680px; }
}

@media (max-width: 640px) {
  .hero { padding: 7rem 0 3.5rem; }
  .hero-subtitle { font-size: 1rem; }
  .hero-points { gap: 0.6rem 1.25rem; margin-top: 2rem; }
  .app-body { grid-template-columns: minmax(0, 1fr); height: 320px; }
  .app-list { display: none; }
  .app-search { display: none; }
  .unit-card { width: 168px; padding: 0.65rem 0.75rem; }
  .event-toast { max-width: 200px; }
  .map-zoom { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .app-live i { animation: none; }
}
</style>
