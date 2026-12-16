<script setup>
import CTA from '../components/CTA.vue';
import {
  BookOpen,
  Code2,
  CreditCard,
  HelpCircle,
  LayoutDashboard,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Satellite,
  UserCog,
  Wrench
} from '@lucide/vue';
import customerCallImage from '../../images/technical-support-customer-call.webp';
import agentCallImage from '../../images/technical-support-agent-call.webp';

const WHATSAPP_URL = 'https://wa.me/233207949676';

const topics = [
  { icon: UserCog, title: 'Account setup', desc: 'Get your organisation, users and roles configured correctly from day one.' },
  { icon: Wrench, title: 'Device installation', desc: 'Wiring guidance and step-by-step installation support for every tracker we supply.' },
  { icon: LayoutDashboard, title: 'Dashboard and app', desc: 'Find reports, build geofences and set notifications without guesswork.' },
  { icon: Satellite, title: 'GPS accuracy and signal', desc: 'Diagnose antenna placement, SIM connectivity and jamming interference.' },
  { icon: RefreshCw, title: 'Firmware updates', desc: 'Guidance on safe over-the-air and wired firmware upgrades.' },
  { icon: CreditCard, title: 'Billing and subscription', desc: 'Invoices, plan changes, SIM renewals and account renewals.' }
];

const checklist = [
  'The unit name, IMEI or vehicle registration involved',
  'When the problem started and what changed around that time',
  'A screenshot of the screen or report you are looking at',
  'Whether one unit or several are affected'
];

const channels = [
  { icon: MessageCircle, title: 'WhatsApp chat', lines: ['Mon – Sat, 8am – 6pm'], action: 'Start a chat', href: WHATSAPP_URL, external: true },
  { icon: Mail, title: 'Email support', lines: ['support@onegps.africa', 'Reply within one business day'], action: 'Send an email', href: 'mailto:support@onegps.africa' },
  { icon: Phone, title: 'Phone support', lines: ['+233-20-794-9676', 'Mon – Sat, 8am – 6pm'], action: 'Call us', href: 'tel:+233207949676' }
];

const selfService = [
  { icon: BookOpen, title: 'Documentation', desc: 'Step-by-step guides for the web platform, admin panel and mobile app.', to: '/docs' },
  { icon: HelpCircle, title: 'FAQ', desc: 'Short answers on pricing, hardware, installation and data.', to: '/faq' },
  { icon: Code2, title: 'API reference', desc: 'Endpoints and examples for connecting OneGPS data to your systems.', to: '/docs/api' }
];
</script>

<template>
  <div class="page-wrap">
    <section class="page-hero">
      <div class="container">
        <div class="page-hero__inner">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <router-link to="/">Home</router-link>
            <span>/</span>
            <router-link to="/contact">Contact</router-link>
            <span>/</span>
            <span>Technical Support</span>
          </nav>
          <span class="eyebrow">Technical support</span>
          <h1>Help for your trackers, platform and account</h1>
          <p class="subtitle">
            Talk to the OneGPS support team about installation, device configuration, the platform
            or billing. Mon – Sat, 8am – 6pm.
          </p>
          <div class="hero-buttons">
            <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="btn-primary btn-large">Chat on WhatsApp</a>
            <a href="mailto:support@onegps.africa" class="btn-secondary btn-large">Email support</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>What we can help with</h2>
          <p>The questions our support desk handles every day.</p>
        </div>
        <div class="grid-3">
          <article v-for="topic in topics" :key="topic.title" v-reveal class="card">
            <span class="card__icon support-icon" aria-hidden="true"><component :is="topic.icon" :size="24" /></span>
            <h3>{{ topic.title }}</h3>
            <p>{{ topic.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container split">
        <div>
          <span class="eyebrow">Faster answers</span>
          <h2 class="section-title">Before you contact us</h2>
          <p class="lead">
            Sending these details with your first message lets an engineer start on the problem
            straight away instead of asking for them.
          </p>
          <ul class="check-list support-checklist">
            <li v-for="item in checklist" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="split__media support-media--portrait">
          <img
            :src="customerCallImage"
            alt="Customer on a phone call with her laptop open"
            width="800"
            height="1198"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>Contact the support team</h2>
          <p>Pick the channel that suits you. A person on our team will answer.</p>
        </div>
        <div class="grid-3">
          <article v-for="channel in channels" :key="channel.title" v-reveal class="card support-channel">
            <span class="card__icon support-icon" aria-hidden="true"><component :is="channel.icon" :size="24" /></span>
            <h3>{{ channel.title }}</h3>
            <p v-for="line in channel.lines" :key="line">{{ line }}</p>
            <a
              :href="channel.href"
              class="btn-outline support-channel__action"
              v-bind="channel.external ? { target: '_blank', rel: 'noopener' } : {}"
            >{{ channel.action }}</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container split">
        <div class="split__media">
          <img
            :src="agentCallImage"
            alt="OneGPS support specialist on a call at her desk"
            width="1200"
            height="675"
            loading="lazy"
          />
        </div>
        <div>
          <span class="eyebrow">Self-service</span>
          <h2 class="section-title">Find the answer yourself</h2>
          <p class="lead">Most how-to questions are already answered in the OneGPS guides.</p>
          <div class="support-links">
            <router-link v-for="item in selfService" :key="item.to" :to="item.to" class="support-link">
              <span class="support-link__icon" aria-hidden="true"><component :is="item.icon" :size="20" /></span>
              <span>
                <strong>{{ item.title }}</strong>
                <span class="support-link__desc">{{ item.desc }}</span>
              </span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <CTA />
  </div>
</template>

<style scoped>
.support-icon {
  color: var(--accent-gold);
}

.support-checklist {
  margin-top: 1.75rem;
}

/* Portrait photo: keep it from towering over the text column. */
.support-media--portrait img {
  max-height: 560px;
  object-fit: cover;
}

.support-channel {
  display: flex;
  flex-direction: column;
}

.support-channel__action {
  margin-top: auto;
  align-self: flex-start;
}

.support-channel p:last-of-type {
  margin-bottom: 1.5rem;
}

.support-links {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.support-link {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  background: var(--glass-bg);
  color: var(--text-primary);
  text-decoration: none;
  transition: var(--transition-normal);
}

.support-link:hover,
.support-link:focus-visible {
  border-color: var(--border-gold);
}

.support-link:focus-visible {
  outline: 2px solid var(--accent-gold);
  outline-offset: 2px;
}

.support-link__icon {
  display: inline-grid;
  place-items: center;
  flex: 0 0 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(230, 172, 3, 0.1);
  color: var(--accent-gold);
}

.support-link strong {
  display: block;
  margin-bottom: 0.2rem;
}

.support-link__desc {
  display: block;
  font-size: 0.875rem;
  color: var(--text-secondary);
}
</style>
