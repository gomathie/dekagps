<script setup>
import CTA from '../../components/CTA.vue';
import FaqAccordion from '../../components/FaqAccordion.vue';
import { Award, Gauge, OctagonAlert, Timer, Trophy, Zap } from '@lucide/vue';
import tripReportImage from '../../../images/reports.webp';

const monitoring = [
  { icon: Gauge, title: 'Speed monitoring', desc: 'Ensure compliance with road speed limits. The system triggers instant alerts for excessive speeding, allowing managers to intervene before costly fines or severe accidents occur.' },
  { icon: OctagonAlert, title: 'Harsh braking detection', desc: 'Pinpoint dangerous, aggressive braking patterns. Use hard data to proactively coach drivers, improve road safety, and reduce wear on brake pads and rotors.' },
  { icon: Zap, title: 'Rapid acceleration tracking', desc: 'Monitor jackrabbit starts and erratic acceleration. Eliminating this driving style cuts fuel waste and minimizes stress on the vehicle drivetrain.' },
  { icon: Timer, title: 'Idle time monitoring', desc: 'Combat unnecessary fuel burn and emissions. Identify drivers who leave engines running during extended stops and enforce anti-idling policies.' },
  { icon: Award, title: 'Safety scoring', desc: 'Automatically compile telemetry data into a straightforward 0-100 safety score for each driver, giving you a clear, objective benchmark of fleet risk.' },
  { icon: Trophy, title: 'Driver ranking', desc: 'Foster healthy competition. Rank drivers on a leaderboard and reward your safest, most efficient operators.' }
];

const benefits = [
  'Reduce accident rates, liability claims, and insurance premiums',
  'Improve fleet-wide fuel efficiency by coaching out aggressive driving habits',
  'Protect your brand by ensuring your branded vehicles are driven safely',
  'Extend the lifespan of your vehicles by minimizing harsh mechanical wear and tear',
  'Create a transparent, accountable, and responsible driving culture'
];

const faqs = [
  {
    q: "How is a driver’s score calculated?",
    a: [
      "The system records events such as harsh acceleration, harsh braking and speeding, converts each into penalty points according to your rules, and summarises them per vehicle, driver and day in the Eco Driving report."
    ]
  },
  {
    q: "Can I see where a violation happened?",
    a: [
      "Yes. The detailed report lists each violation with the measured value, the penalty points and the address, with a link that opens the location on the map."
    ]
  },
  {
    q: "How does the system know who was driving?",
    a: [
      "Drivers can be identified with an iButton key or RFID card read by the tracker, or by face on supported AI dashcams, so events are attributed to the right person. RFID and iButton identification are part of the Premium plan."
    ]
  },
  {
    q: "Do I need extra hardware?",
    a: [
      "Speeding, harsh braking, acceleration and idling come from the GPS tracker. AI dashcams add distraction, phone use and fatigue alerts with video of each event."
    ]
  },
  {
    q: "Can I change what counts as a violation?",
    a: [
      "Yes. You set the thresholds and the penalty points for each rule, so scoring matches your company policy and vehicle types."
    ]
  },
  {
    q: "Which plan includes driver scoring?",
    a: [
      "Driver behavior scoring for harsh braking and speeding is included from the Standard plan, together with restricted-area and night-driving curfew alerts. See the pricing page for details."
    ]
  }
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
            <span>Driver Behavior</span>
          </nav>
          <span class="eyebrow">Safety</span>
          <h1>Driver behavior monitoring</h1>
          <p class="subtitle">
            Assess driver performance with penalty points for violations such as speeding,
            excessive acceleration, and harsh braking.
          </p>
          <div class="hero-buttons">
            <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
            <router-link to="/pricing" class="btn-secondary btn-large">See Pricing</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container split">
        <div>
          <span class="eyebrow">Scoring &amp; risk</span>
          <h2 class="section-title">Safety, scoring and risk reduction</h2>
          <p class="lead">
            Combine telematics metrics with scoring rules to benchmark driver performance. Reward
            safe driving and identify risk patterns before accidents occur.
          </p>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li><strong>Reduced fuel waste:</strong> curb aggressive acceleration and high-rev idling.</li>
            <li><strong>Lower insurance risk:</strong> proven safety records support lower fleet premiums.</li>
          </ul>
        </div>
        <div class="split__media">
          <img :src="tripReportImage" alt="OneGPS trip report with stops and durations on the map" width="1348" height="842" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>What we monitor</h2>
          <p>Every risky habit, measured the same way for every driver.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in monitoring" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container section-narrow">
        <div class="section-header">
          <h2>Key benefits</h2>
        </div>
        <ul class="check-list check-list--2col">
          <li v-for="benefit in benefits" :key="benefit">{{ benefit }}</li>
        </ul>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Driver behavior FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <CTA
      title="Improve driver safety today"
      text="Get real-time insights into driver performance and reduce fleet risk."
    />
  </div>
</template>
