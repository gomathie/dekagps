<script setup>
import { computed } from 'vue';
// A photo presented as a OneGPS camera frame: the same overlay fields the platform shows on
// video (channel, date/time, GPS coordinates, speed), plus optional AI detection boxes.
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  channel: { type: String, default: 'CH1 · Road' },
  time: { type: String, default: '2026-12-17 07:42:18' },
  coords: { type: String, default: 'N 5.5502°  W 0.2174°' },
  speed: { type: Number, default: 0 },
  event: { type: String, default: '' },
  // 'alert' (red) or 'ok' (green)
  tone: { type: String, default: 'alert' },
  // [{ x, y, w, h, label?, tone? }] in percent of the frame
  boxes: { type: Array, default: () => [] },
  width: { type: Number, default: 1200 },
  height: { type: Number, default: 800 }
});

// Small frames show only the clock, so the top bar stays on one line.
const date = computed(() => props.time.split(' ')[0]);
const clock = computed(() => props.time.split(' ').slice(1).join(' '));
</script>

<template>
  <figure class="dashcam">
    <img :src="src" :alt="alt" :width="width" :height="height" loading="lazy" />
    <div class="dashcam__overlay" aria-hidden="true">
      <span class="dashcam__corner dashcam__corner--tl"></span>
      <span class="dashcam__corner dashcam__corner--tr"></span>
      <span class="dashcam__corner dashcam__corner--bl"></span>
      <span class="dashcam__corner dashcam__corner--br"></span>

      <div class="dashcam__bar dashcam__bar--top">
        <span class="dashcam__rec"><i></i>REC</span>
        <span>{{ channel }}</span>
        <span class="dashcam__spacer"></span>
        <span><span class="dashcam__date">{{ date }} </span>{{ clock }}</span>
      </div>

      <span v-if="event" class="dashcam__event" :class="`dashcam__event--${tone}`">{{ event }}</span>

      <span
        v-for="(box, i) in boxes"
        :key="i"
        class="dashcam__box"
        :class="`dashcam__box--${box.tone || tone}`"
        :style="{ left: box.x + '%', top: box.y + '%', width: box.w + '%', height: box.h + '%' }"
      >
        <em v-if="box.label">{{ box.label }}</em>
      </span>

      <div class="dashcam__bar dashcam__bar--bottom">
        <span>{{ coords }}</span>
        <span class="dashcam__spacer"></span>
        <span class="dashcam__speed">{{ speed }} <small>km/h</small></span>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.dashcam {
  position: relative;
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #000;
  box-shadow: var(--shadow-elevated);
  border: 1px solid var(--glass-border);
  aspect-ratio: 3 / 2;
  container-type: inline-size;
}

.dashcam img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: contrast(1.06) saturate(0.88);
}

.dashcam__overlay {
  position: absolute;
  inset: 0;
  font-family: ui-monospace, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  color: #fff;
  font-size: clamp(0.62rem, 1.15vw, 0.8rem);
  letter-spacing: 0.04em;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
  background:
    radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.45) 100%),
    repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px 3px);
  pointer-events: none;
}

.dashcam__bar {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 0.9em;
  padding: 1.15em 1.9em;
}

.dashcam__bar--top {
  top: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.55), transparent);
}

.dashcam__bar--bottom {
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
}

.dashcam__bar > span {
  white-space: nowrap;
}

.dashcam__spacer { flex: 1; }

.dashcam__rec {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  font-weight: 700;
}

.dashcam__rec i {
  width: 0.7em;
  height: 0.7em;
  border-radius: 50%;
  background: #ff3b30;
  box-shadow: 0 0 8px rgba(255, 59, 48, 0.8);
  animation: dashcam-blink 1.2s steps(2, start) infinite;
}

.dashcam__speed {
  font-size: 1.35em;
  font-weight: 700;
  color: var(--accent-gold);
}

.dashcam__speed small {
  font-size: 0.7em;
  color: #fff;
  font-weight: 400;
}

.dashcam__event {
  position: absolute;
  top: 3.6em;
  right: 1.9em;
  padding: 0.35em 0.75em;
  border-radius: 4px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-shadow: none;
}

.dashcam__event--alert { background: #ff3b30; color: #fff; }
.dashcam__event--ok { background: #34c759; color: #04210f; }

.dashcam__box {
  position: absolute;
  border: 2px solid;
  border-radius: 3px;
}

.dashcam__box--alert { border-color: #ff3b30; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 0 14px rgba(255, 59, 48, 0.45); }
.dashcam__box--ok { border-color: #34c759; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 0 14px rgba(52, 199, 89, 0.4); }
.dashcam__box--info { border-color: rgba(255, 255, 255, 0.75); }

.dashcam__box em {
  position: absolute;
  bottom: 100%;
  left: -2px;
  margin-bottom: 3px;
  padding: 0.15em 0.45em;
  font-style: normal;
  font-size: 0.9em;
  white-space: nowrap;
  border-radius: 2px;
  text-shadow: none;
}

.dashcam__box--alert em { background: #ff3b30; color: #fff; }
.dashcam__box--ok em { background: #34c759; color: #04210f; }
.dashcam__box--info em { background: rgba(0, 0, 0, 0.6); color: #fff; }

.dashcam__corner {
  position: absolute;
  width: 18px;
  height: 18px;
  border-color: rgba(255, 255, 255, 0.55);
  border-style: solid;
  border-width: 0;
}

.dashcam__corner--tl { top: 10px; left: 10px; border-top-width: 2px; border-left-width: 2px; }
.dashcam__corner--tr { top: 10px; right: 10px; border-top-width: 2px; border-right-width: 2px; }
.dashcam__corner--bl { bottom: 10px; left: 10px; border-bottom-width: 2px; border-left-width: 2px; }
.dashcam__corner--br { bottom: 10px; right: 10px; border-bottom-width: 2px; border-right-width: 2px; }

@container (max-width: 440px) {
  .dashcam__date { display: none; }
  .dashcam__bar { padding: 0.95em 1.5em; gap: 0.6em; }
}

@keyframes dashcam-blink {
  to { visibility: hidden; }
}

@media (prefers-reduced-motion: reduce) {
  .dashcam__rec i { animation: none; }
}
</style>
