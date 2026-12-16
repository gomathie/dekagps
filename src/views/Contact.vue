<script setup>
import ContactForm from '../components/ContactForm.vue';
import CTA from '../components/CTA.vue';
import { LifeBuoy, Mail, MapPin, Phone } from '@lucide/vue';

const details = [
  {
    icon: MapPin,
    title: 'Address',
    lines: ['Kasoa, Human Rights Road', 'Accra, Ghana, Ring Road Barrier']
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+233-20-794-9676', 'Mon – Sat: 8am – 6pm; Sun CLOSED']
  },
  {
    icon: Mail,
    title: 'Contact',
    lines: ['info@onegps.africa']
  },
  {
    icon: LifeBuoy,
    title: 'Technical Support',
    lines: ['support@onegps.africa'],
    link: { to: '/technical-support', label: 'Visit the support page' }
  }
];
</script>

<template>
  <div class="page-wrap">
    <section class="page-hero">
      <div class="container">
        <div class="page-hero__inner">
          <span class="eyebrow">Contact</span>
          <h1>Talk to the OneGPS team</h1>
          <p class="subtitle">
            Whether you're comparing trackers, planning a nationwide rollout or need help with an
            existing installation, we're ready to help.
          </p>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <ContactForm
          heading="Fill out a form to get started"
          intro="Send us a message and a OneGPS specialist will respond within one business day."
          button-label="Send Message"
          :message-required="true"
          note="By submitting this form you agree to be contacted about your enquiry. We never share your details with third parties."
        />
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Reach us directly</h2>
          <p>Head office, support desk and business hours at a glance.</p>
        </div>
        <div class="grid-4">
          <article v-for="detail in details" :key="detail.title" class="card text-center">
            <span class="contact-icon" aria-hidden="true"><component :is="detail.icon" :size="22" /></span>
            <h3>{{ detail.title }}</h3>
            <p v-for="line in detail.lines" :key="line">{{ line }}</p>
            <router-link v-if="detail.link" :to="detail.link.to" class="contact-link">{{ detail.link.label }}</router-link>
          </article>
        </div>

        <div class="text-center" style="margin-top: 3rem;">
          <a href="https://wa.me/233207949676" target="_blank" rel="noopener" class="btn-outline btn-large">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>

    <CTA />
  </div>
</template>

<style scoped>
.contact-icon {
  display: inline-grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
  border: 1px solid rgba(230, 172, 3, 0.3);
  border-radius: 12px;
  background: rgba(230, 172, 3, 0.08);
  color: var(--accent-gold);
}

.contact-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--accent-gold);
  font-weight: 600;
  font-size: 0.9rem;
}

.contact-link:hover,
.contact-link:focus-visible {
  text-decoration: underline;
}
</style>
