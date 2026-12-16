<script setup>
import CTA from '../../components/CTA.vue';
import { CalendarClock, Leaf, Lock, ShieldCheck, Smartphone, Zap } from '@lucide/vue';

const highlights = [
  { icon: Lock, title: 'Smart locks & surveillance', desc: '24/7 HD camera streaming and encrypted access.' },
  { icon: Leaf, title: 'Energy optimization', desc: 'Automated power saving on air conditioning and lighting.' }
];

const features = [
  { icon: CalendarClock, title: 'Smart automation', desc: 'Schedule lighting, climate, and appliances to suit your lifestyle.' },
  { icon: Smartphone, title: 'Remote control', desc: 'Manage devices from your phone, anytime, anywhere.' },
  { icon: Zap, title: 'Energy efficiency', desc: 'Track energy usage and reduce utility costs.' },
  { icon: ShieldCheck, title: 'Home security', desc: 'Live surveillance, smart locks, and real-time alerts to keep your home secure.' }
];

const steps = [
  { title: 'Install devices', desc: 'Install smart sensors, cameras, and controllers.' },
  { title: 'Connect the platform', desc: 'Connect via a secure, cloud-powered IoT platform.' },
  { title: 'Control and monitor', desc: 'Control and monitor from your phone or voice assistant.' },
  { title: 'Automate', desc: 'Automate based on your preferences and routines.' }
];

const reasons = [
  'Simple setup and seamless integration',
  'Scalable for homes and smart buildings',
  'End-to-end support and customization',
  'Secure, encrypted device communication',
  'Affordable, future-ready technology'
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
            <router-link to="/services">Services</router-link>
            <span>/</span>
            <span>IoT &amp; Smart Homes</span>
          </nav>
          <span class="eyebrow">Smart living</span>
          <h1>IoT and smart home solutions</h1>
          <p class="subtitle">
            Smart sensors, cameras, and controllers, installed for you. Smart home security with
            real-time monitoring, remote access, and automated alerts.
          </p>
          <div class="hero-buttons">
            <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
            <router-link to="/contact" class="btn-secondary btn-large">Talk to an Expert</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container split">
        <div>
          <span class="eyebrow">Intelligent automation</span>
          <h2 class="section-title">Complete control of your living space</h2>
          <p class="lead">
            From automated climate and ambient lighting to smart biometrics and intrusion detection,
            OneGPS turns residential and commercial properties into connected, secure spaces.
          </p>
        </div>
        <div class="grid-2">
          <article v-for="item in highlights" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>What you can do</h2>
          <p>One app for the devices in your home or building.</p>
        </div>
        <div class="grid-4">
          <article v-for="item in features" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container split">
        <div>
          <span class="eyebrow">How it works</span>
          <h2 class="section-title">From installation to automation in four steps</h2>
          <ol class="steps" style="margin-top: 2rem;">
            <li v-for="step in steps" :key="step.title">
              <div><strong>{{ step.title }}</strong>{{ step.desc }}</div>
            </li>
          </ol>
        </div>
        <div>
          <span class="eyebrow">Why OneGPS</span>
          <h2 class="section-title">Why choose OneGPS IoT and smart home solutions?</h2>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li v-for="reason in reasons" :key="reason">{{ reason }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="quote-card" style="max-width: 720px; margin: 0 auto;">
          <blockquote>"OneGPS made our home smart, easy to control and totally secure."</blockquote>
          <cite>Amara K., Homeowner</cite>
        </div>
      </div>
    </section>

    <CTA
      title="Ready to make your home smarter?"
      text="Connect with our team to build a custom smart home system today."
      to="/contact"
      label="Contact Us"
      secondary-to="/book-a-demo"
      secondary-label="Book a Demo"
    />
  </div>
</template>
