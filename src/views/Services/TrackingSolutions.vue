<script setup>
import CTA from '../../components/CTA.vue';
import FaqAccordion from '../../components/FaqAccordion.vue';
import { BarChart3, Car, LayoutDashboard, MapPin, Package, Route, Smartphone, Target, UserCheck } from '@lucide/vue';
import trackingImage from '../../../images/real-time-vehicle-tracking.webp';
import alertsImage from '../../../images/photo_2025-05-14_00-31-08.webp';

const solutions = [
  { icon: Car, title: 'Vehicle tracking', desc: 'Real-time location monitoring, speed analysis, route history playback, fuel consumption metrics, and driver behavior analytics for any vehicle type.' },
  { icon: Package, title: 'Asset tracking', desc: 'Monitor the exact location of valuable equipment, generators, or goods in transit. Use geofencing and receive instant movement or tamper alerts.' },
  { icon: LayoutDashboard, title: 'Fleet management', desc: 'A centralized platform for dispatch coordination, automated maintenance scheduling, compliance tracking, and operational reporting.', to: '/fleet-management' }
];

const features = [
  { icon: MapPin, title: 'Real-time GPS tracking', desc: 'Second-by-second visibility into your entire fleet or asset inventory from any device.' },
  { icon: Target, title: 'Geofencing', desc: 'Establish virtual perimeters and trigger alerts the moment an asset enters or leaves a designated zone.' },
  { icon: Route, title: 'Route optimization', desc: 'Plan efficient paths to reduce mileage, cut fuel costs, and ensure faster delivery times.' },
  { icon: UserCheck, title: 'Driver behavior monitoring', desc: 'Monitor and score drivers on speeding, harsh braking, rapid cornering, and excessive idling.', to: '/driver-behavior' },
  { icon: BarChart3, title: 'Reporting & analytics', desc: 'Custom dashboards and scheduled reports to track ROI, fuel usage, and overall fleet performance.' },
  { icon: Smartphone, title: 'Mobile app', desc: 'iOS and Android apps that bring fleet control to your pocket.' }
];

const steps = [
  { title: 'Install trackers', desc: 'Our certified engineers install tamper-proof GPS trackers on your vehicles, heavy assets, or equipment.' },
  { title: 'Connect the platform', desc: 'The hardware connects to the OneGPS cloud platform and starts a secure, encrypted stream of telemetry data.' },
  { title: 'Track and monitor', desc: 'Log in via the web portal or mobile app to track movements, monitor engine health, and view live maps.' },
  { title: 'Act on data', desc: 'Use automated alerts, maintenance reports, and driver scores to make decisions that boost safety and profitability.' }
];

const benefits = [
  'Complete asset visibility and a lower risk of theft or unauthorized use',
  'Lower operational costs by cutting unnecessary fuel burn and optimizing maintenance',
  'Better driver safety, enforced driving policies, and regulatory compliance',
  'Faster, informed decisions backed by real-time and historical telematics data',
  'More customer trust with precise dispatching and accurate arrival times'
];

const faqs = [
  {
    q: "How does a GPS tracker work?",
    a: [
      "The tracker determines its position from GPS satellites and sends it, with speed, ignition and sensor data, to the OneGPS platform over the mobile network. If no mobile connection is available, records are kept in the tracker’s memory and sent when the connection returns."
    ]
  },
  {
    q: "Can I replay where a vehicle has been?",
    a: [
      "Yes. Select a period to see the route on the map, then use the player to replay it with adjustable speed. Event markers show stops, speeding, fuel events and more along the way."
    ]
  },
  {
    q: "How long is location history kept?",
    a: [
      "It depends on your plan: 30 days on Basic, 90 days on Standard and 365 days on Premium. History covers trips, route playback and reports."
    ]
  },
  {
    q: "How do geofence alerts work?",
    a: [
      "Draw a zone on the map, such as a depot, customer site or restricted area, and choose which vehicles it applies to. You are notified by e-mail, SMS or push notification when a vehicle enters or leaves it. The Basic plan includes up to 10 zones; Standard and Premium are unlimited."
    ]
  },
  {
    q: "Can I use trackers I already have?",
    a: [
      "Often, yes. The platform supports devices from many manufacturers, including Teltonika, Queclink, Suntech, Jointech, Topflytech and GoSafe. Send us the model and we will confirm."
    ]
  },
  {
    q: "Is there a mobile app?",
    a: [
      "Yes, for Android 10 or later and iOS 14 or later. It shows live locations, history, notifications and, with cameras installed, video."
    ]
  },
  {
    q: "What does GPS tracking cost?",
    a: [
      "GPS trackers are a one-time purchase, and plans are billed per vehicle, monthly or annually. See the pricing page for current plans and prices."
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
            <span>Tracking Solutions</span>
          </nav>
          <span class="eyebrow">Tracking</span>
          <h1>Real-time tracking solutions</h1>
          <p class="subtitle">
            Real-time GPS tracking for vehicles, assets, and personnel, engineered for control,
            efficiency, and security.
          </p>
          <div class="hero-buttons">
            <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
            <router-link to="/pricing" class="btn-secondary btn-large">See Pricing</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>Tracking for every moving or stationary asset</h2>
          <p>Configurations tailored to vehicles, equipment and whole fleets.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in solutions" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <router-link v-if="item.to" :to="item.to" class="learn-more">Learn more →</router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container split">
        <div>
          <span class="eyebrow">Live visibility</span>
          <h2 class="section-title">Complete control over remote operations</h2>
          <p class="lead">
            From central dispatch consoles to mobile field apps, OneGPS equips operators with
            instant telemetry, automated speed alerts, and geofence controls.
          </p>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li><strong>Reliable connections:</strong> cellular data with fallback.</li>
            <li><strong>Instant alerts:</strong> SMS, email and push notifications.</li>
          </ul>
        </div>
        <div class="split__media">
          <img :src="alertsImage" alt="OneGPS live map with an alerts window" width="1280" height="579" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>Core features</h2>
          <p>Everything you need to monitor, control, and protect.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in features" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <router-link v-if="item.to" :to="item.to" class="learn-more">Learn more →</router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container split">
        <div class="split__media">
          <img :src="trackingImage" alt="OneGPS real-time vehicle tracking on the map" width="1348" height="842" loading="lazy" />
        </div>
        <div>
          <span class="eyebrow">How it works</span>
          <h2 class="section-title">From installation to action in four steps</h2>
          <ol class="steps" style="margin-top: 2rem;">
            <li v-for="step in steps" :key="step.title">
              <div><strong>{{ step.title }}</strong>{{ step.desc }}</div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container section-narrow">
        <div class="section-header">
          <h2>Benefits of OneGPS tracking</h2>
        </div>
        <ul class="check-list check-list--2col">
          <li v-for="benefit in benefits" :key="benefit">{{ benefit }}</li>
        </ul>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>GPS tracking FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <CTA
      title="Gain full control of your moving world"
      text="Take the first step toward smarter tracking today."
    />
  </div>
</template>
