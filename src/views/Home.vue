<script setup>
import {
  Award,
  BadgeCheck,
  Clock3,
  Code2,
  Cpu,
  Headset,
  History,
  Languages,
  Layers,
  Plug,
  ShieldCheck,
  Users,
  Wallet
} from '@lucide/vue'
import Hero from '../components/Hero.vue';
import Solutions from '../components/Solutions.vue';
import CTA from '../components/CTA.vue';
import DashcamView from '../components/DashcamView.vue';
import roadTrucksImage from '../../images/dashcam-road-trucks-ahead.webp';
import industrialLogoFallback from '../../images/industrial-logo_logo2.webp';

// Figures already stated on the site: About (15+ years), support hours (Mon–Sat, 8am–6pm), Why partner
// (support in English and French) and the API reference (74 v2 + 96 v3 endpoints).
const stats = [
  { icon: History, value: '15+', label: 'Years in vehicle tracking and fleet management' },
  { icon: Clock3, value: 'Mon–Sat', label: 'Technical support, 8am–6pm' },
  { icon: Languages, value: 'EN · FR', label: 'Support in English and French' },
  { icon: Code2, value: '170', label: 'Documented REST API endpoints' }
]

const reasons = [
  { icon: Layers, title: 'Fits any industry', text: 'From real-time fleet tracking to full digitalization and business intelligence, OneGPS adapts to the project in front of you.' },
  { icon: Plug, title: 'Seamless API integrations', text: 'Send processed data to visualization tools, ERP, BI and accounting systems through documented APIs.' },
  { icon: Cpu, title: 'Hardware-agnostic', text: 'Works with most GPS device models, from scooter trackers to multi-input devices with CAN bus and OBD support.' },
  { icon: Headset, title: 'Technical consulting', text: 'Support in English and French, implementation assistance, expert-led training and certification for partners.' },
  { icon: BadgeCheck, title: 'White-labeling', text: 'Run the platform under the OneGPS brand, or under your own brand identity with a white-labeled solution.' },
  { icon: Users, title: 'OneGPS community', text: 'A network of telematics and IoT experts for knowledge exchange, technology sharing and problem-solving.' }
]

const values = [
  { icon: Award, title: 'Experience', text: 'More than 15 years of experience in vehicle tracking and fleet management solutions.' },
  { icon: Wallet, title: 'Affordability', text: 'Dependable, high-quality GPS hardware and software that stays budget-friendly.' },
  { icon: ShieldCheck, title: 'Advanced technologies', text: 'Telemetry integration, scalable architecture and dedicated support in English and French.' }
]
</script>

<template>
  <div class="home-page">
    <Hero />

    <section class="trusted-by" aria-label="Hardware and industry partners">
      <div class="container">
        <p class="trusted-label">Trusted by industry leaders &amp; hardware providers</p>
        <div class="logo-row">
          <img src="../../images/telto-e1724330667289-1-300x69.png" alt="Teltonika">
          <img src="../../images/xbr1-1-e1773316267570.png" alt="XBR">
          <img src="../../images/industrial-logo_logo2-1-e1773316282668.webp" alt="Industrial" @error="(e) => e.target.src = industrialLogoFallback">
        </div>
      </div>
    </section>

    <section class="stats" aria-label="OneGPS in numbers">
      <div class="container stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat" v-reveal>
          <component :is="stat.icon" :size="22" class="stat-icon" aria-hidden="true" />
          <strong>{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <Solutions />

    <section class="why-partner" id="features">
      <div class="container why-grid">
        <div class="why-intro" v-reveal>
          <p class="section-kicker">Why partner with OneGPS</p>
          <h2>Everything you need to scale your fleet operations.</h2>
          <p>
            One platform, open integrations and a team that supports you from the first tracker to
            nationwide deployments.
          </p>
          <router-link to="/book-a-demo" class="btn-primary">Talk to our team</router-link>
        </div>

        <div class="partner-grid">
          <article v-for="reason in reasons" :key="reason.title" class="partner-card" v-reveal>
            <span class="partner-icon"><component :is="reason.icon" :size="20" aria-hidden="true" /></span>
            <h3>{{ reason.title }}</h3>
            <p>{{ reason.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint" aria-labelledby="home-video-title">
      <div class="container split">
        <div v-reveal>
          <p class="section-kicker">New · Video telematics</p>
          <h2 id="home-video-title" class="section-title">See what your drivers see</h2>
          <p class="lead">
            AI dashcams add road and cabin video to OneGPS. Get an alert and a clip when there is a
            collision risk, distraction or fatigue, with GPS position and speed on every frame.
          </p>
          <div class="hero-buttons" style="margin-top: 2rem;">
            <router-link to="/video-telematics" class="btn-primary">Explore video telematics</router-link>
            <router-link to="/pricing" class="btn-secondary">Dashcams from GHC 1,550</router-link>
          </div>
        </div>
        <DashcamView
          v-reveal
          :src="roadTrucksImage"
          alt="Road camera view of an oncoming truck in the vehicle's lane, marked as a forward collision risk"
          channel="CH1 · Road"
          time="2026-12-17 07:42:18"
          coords="N 5.5502°  W 0.4174°"
          :speed="68"
          event="Forward collision risk"
          :boxes="[
            { x: 36.5, y: 54, w: 11.5, h: 25, label: 'Vehicle in lane' },
            { x: 51.5, y: 56, w: 12, h: 23.5, tone: 'info' }
          ]"
        />
      </div>
    </section>

    <section class="install-cta" v-reveal>
      <div class="container">
        <div class="install-cta__panel">
          <div>
            <h2>Interested in a tracker installation?</h2>
            <p>Talk to us today and get a recommendation for your vehicles and sensors.</p>
          </div>
          <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
        </div>
      </div>
    </section>

    <section class="about-us" v-reveal>
      <div class="container about-grid">
        <div class="about-visual">
          <img src="../../images/portrait-african-american-man-factory.webp" alt="OneGPS field technician" loading="lazy">
        </div>
        <div class="about-content">
          <p class="section-kicker">About us</p>
          <h2>Our mission &amp; vision</h2>
          <p class="about-lead">
            To revolutionize the way businesses manage their fleets, providing real-time insights and
            actionable data that drive smarter decisions, reduce costs, and improve safety.
          </p>
          <ul class="value-list">
            <li v-for="value in values" :key="value.title">
              <span class="value-icon"><component :is="value.icon" :size="18" aria-hidden="true" /></span>
              <div>
                <h3>{{ value.title }}</h3>
                <p>{{ value.text }}</p>
              </div>
            </li>
          </ul>
          <router-link to="/services" class="btn-outline">Learn more about us</router-link>
        </div>
      </div>
    </section>

    <CTA />
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  padding: 0 1.5rem;
}

.section-kicker {
  margin-bottom: 0.85rem;
  color: var(--accent-gold);
  font-family: var(--font-heading);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

/* ── Partners ── */
.trusted-by {
  padding: 2.75rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  background: var(--bg-darker);
  text-align: center;
}

.trusted-label {
  margin-bottom: 1.5rem;
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.logo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2.5rem 4rem;
}

.logo-row img {
  height: 34px;
  filter: grayscale(100%) brightness(1.6) opacity(0.55);
  transition: var(--transition);
}

.logo-row img:hover {
  filter: grayscale(0%) opacity(1);
}

/* ── Stats ── */
.stats {
  padding: 4.5rem 0;
  background: var(--bg-darker);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.stat {
  padding: 1.75rem 1.5rem;
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(0, 30, 56, 0.7), rgba(0, 23, 45, 0.35));
}

.stat-icon {
  color: var(--accent-gold);
}

.stat strong {
  display: block;
  margin: 1.1rem 0 0.35rem;
  color: #fff;
  font-family: var(--font-heading);
  font-size: 2.4rem;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}

.stat span {
  color: var(--text-muted);
  font-size: 0.88rem;
  line-height: 1.5;
}

/* ── Why partner ── */
.why-partner {
  padding: 7rem 0;
}

.why-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
  gap: 4rem;
  align-items: start;
}

.why-intro {
  position: sticky;
  top: 7rem;
}

.why-intro h2 {
  margin-bottom: 1.25rem;
  font-size: clamp(1.9rem, 3.4vw, 2.75rem);
  line-height: 1.12;
  letter-spacing: 0;
}

.why-intro p:not(.section-kicker) {
  margin-bottom: 2rem;
}

.partner-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.partner-card {
  padding: 1.75rem;
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  background: var(--glass-bg);
  transition: border-color var(--transition-fast), transform var(--transition-fast);
}

.partner-card:hover {
  border-color: var(--border-gold);
  transform: translateY(-3px);
}

.partner-icon,
.value-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(230, 172, 3, 0.3);
  border-radius: 10px;
  background: rgba(230, 172, 3, 0.08);
  color: var(--accent-gold);
}

.partner-card h3 {
  margin: 1.25rem 0 0.6rem;
  font-size: 1.05rem;
}

.partner-card p {
  color: var(--text-muted);
  font-size: 0.92rem;
  line-height: 1.65;
}

/* ── Installation CTA ── */
.install-cta {
  padding: 0 0 6rem;
}

.install-cta__panel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 3.25rem 3.5rem;
  border: 1px solid var(--border-gold);
  border-radius: 16px;
  background:
    linear-gradient(90deg, rgba(0, 16, 34, 0.96) 0%, rgba(0, 23, 45, 0.82) 55%, rgba(0, 23, 45, 0.55) 100%),
    url('../../images/truck-vehicle-with-trailers-background_600x316.webp') right center / cover;
}

.install-cta__panel h2 {
  margin-bottom: 0.5rem;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  letter-spacing: 0;
}

.install-cta__panel p {
  margin: 0;
}

/* ── About ── */
.about-us {
  padding: 0 0 7rem;
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 4.5rem;
  align-items: center;
}

.about-visual img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 4.2;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: var(--shadow-elevated);
}

.about-content h2 {
  margin-bottom: 1rem;
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
  letter-spacing: 0;
}

.about-lead {
  margin-bottom: 2rem;
  font-size: 1.05rem;
}

.value-list {
  display: grid;
  gap: 1.25rem;
  margin: 0 0 2.25rem;
  padding: 0;
  list-style: none;
}

.value-list li {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.value-list .value-icon {
  flex: 0 0 42px;
}

.value-list h3 {
  margin-bottom: 0.25rem;
  font-size: 1rem;
}

.value-list p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

@media (max-width: 992px) {
  .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .why-grid { grid-template-columns: minmax(0, 1fr); gap: 2.5rem; }
  .why-intro { position: static; }
  .about-grid { grid-template-columns: minmax(0, 1fr); gap: 2.5rem; }
  .about-visual img { aspect-ratio: 16 / 10; }
}

@media (max-width: 640px) {
  .stats { padding: 3rem 0; }
  .stat { padding: 1.25rem 1rem; }
  .stat strong { font-size: 1.6rem; }
  .why-partner { padding: 5rem 0; }
  .partner-grid { grid-template-columns: minmax(0, 1fr); }
  .install-cta__panel { padding: 2.25rem 1.5rem; }
  .about-us { padding-bottom: 5rem; }
}
</style>
