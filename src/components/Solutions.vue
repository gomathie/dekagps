<script setup>
import { ArrowUpRight, Fuel, Gauge, Home, PlugZap } from '@lucide/vue'

const solutions = [
  {
    icon: Fuel,
    tag: 'Fleet',
    title: 'Fleet & fuel management',
    text: 'Mitigate fuel theft and optimize consumption with real-time analytics, CAN bus data, and capacitive fuel level sensors.',
    to: '/fleet-management'
  },
  {
    icon: Gauge,
    tag: 'Telematics',
    title: 'Advanced telematics',
    text: 'Monitor live asset locations, route histories, and OBD-II engine diagnostics to improve fleet performance and security.',
    to: '/tracking-solutions'
  },
  {
    icon: Home,
    tag: 'IoT',
    title: 'IoT & smart environments',
    text: 'Extend connectivity beyond vehicles with real-time alerts, sensor data, remote access, and industrial automation.',
    to: '/iot-smart-homes'
  },
  {
    icon: PlugZap,
    tag: 'Integrations',
    title: 'Custom web & API solutions',
    text: 'Connect telematics data to your ERP, CRM, or bespoke logistics portal through robust REST webhooks and custom development.',
    to: '/web-services'
  }
]
</script>

<template>
  <section class="solutions" id="solutions" aria-labelledby="solutions-title">
    <div class="container">
      <div class="solutions-heading" v-reveal>
        <div>
          <p class="solutions-kicker">One platform, many possibilities</p>
          <h2 id="solutions-title">Solutions that keep your operation moving</h2>
        </div>
        <p class="solutions-intro">
          From fleet visibility to connected environments, OneGPS brings the data, tools, and
          integrations your team needs into one clear view.
        </p>
      </div>

      <div class="solutions-grid">
        <router-link
          v-for="item in solutions"
          :key="item.to"
          :to="item.to"
          class="solution-card"
          v-reveal
        >
          <div class="solution-card__top">
            <span class="solution-card__icon" aria-hidden="true"><component :is="item.icon" :size="22" /></span>
            <span class="solution-card__tag">{{ item.tag }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <span class="solution-card__cta">
            Explore
            <span class="solution-card__arrow" aria-hidden="true"><ArrowUpRight :size="16" /></span>
          </span>
        </router-link>
      </div>

      <div class="solutions-more" v-reveal>
        <router-link to="/services" class="learn-more">View all services →</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions {
  padding: 7rem 0;
  background: #061b31;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.solutions-heading {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: end;
  gap: 3rem;
  margin-bottom: 3rem;
}

.solutions-kicker {
  margin-bottom: 0.75rem;
  color: var(--accent-gold);
  font-family: var(--font-heading);
  font-size: 0.875rem;
  font-weight: 600;
}

.solutions-heading h2 {
  margin: 0;
  max-width: 560px;
  font-size: clamp(1.9rem, 3.2vw, 2.6rem);
  line-height: 1.12;
  letter-spacing: -0.01em;
}

.solutions-intro {
  margin: 0;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.7;
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.solution-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--glass-border);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01));
  color: inherit;
  text-decoration: none;
  overflow: hidden;
  transition: border-color var(--transition-fast), background-color var(--transition-fast), transform var(--transition-fast);
}

/* Soft gold light that appears from the top edge on hover. */
.solution-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 60% at 50% 0%, rgba(230, 172, 3, 0.14), transparent 70%);
  opacity: 0;
  transition: opacity var(--transition-normal);
  pointer-events: none;
}

.solution-card:hover {
  border-color: var(--border-gold);
  transform: translateY(-3px);
}

.solution-card:hover::before { opacity: 1; }

.solution-card:focus-visible {
  outline: 2px solid var(--accent-gold);
  outline-offset: 3px;
}

.solution-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.75rem;
}

.solution-card__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: var(--accent-gold);
  background: rgba(230, 172, 3, 0.1);
  border: 1px solid rgba(230, 172, 3, 0.25);
}

.solution-card__tag {
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--glass-border);
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 500;
}

.solution-card h3 {
  margin: 0 0 0.75rem;
  color: var(--text-primary);
  font-size: 1.125rem;
  line-height: 1.3;
  letter-spacing: 0;
}

.solution-card p {
  flex-grow: 1;
  margin: 0 0 1.75rem;
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.65;
}

.solution-card__cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.25rem;
  border-top: 1px solid var(--glass-border);
  color: var(--text-primary);
  font-family: var(--font-heading);
  font-size: 0.9375rem;
  font-weight: 600;
}

.solution-card__arrow {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--glass-border);
  color: var(--accent-gold);
  transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
}

.solution-card:hover .solution-card__arrow {
  background: var(--accent-gold);
  border-color: var(--accent-gold);
  color: var(--bg-primary);
}

.solutions-more {
  margin-top: 2rem;
  text-align: center;
}

@media (max-width: 1100px) {
  .solutions-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 768px) {
  .solutions { padding: 5rem 0; }
  .solutions-heading { grid-template-columns: 1fr; gap: 1rem; margin-bottom: 2.25rem; }
}

@media (max-width: 640px) {
  .solutions-grid { grid-template-columns: minmax(0, 1fr); }
}

@media (prefers-reduced-motion: reduce) {
  .solution-card:hover { transform: none; }
}
</style>
