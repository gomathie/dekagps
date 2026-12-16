<script setup>
import CTA from '../../components/CTA.vue';
import FaqAccordion from '../../components/FaqAccordion.vue';
import { Cable, Gauge, Layers, RadioTower, ShieldAlert, TrendingUp } from '@lucide/vue';
import fleetMapImage from '../../../images/photo_2025-05-14_00-31-00.webp';

const capabilities = [
  { icon: Layers, title: 'Oversee multi-level fleets', desc: 'Define complex user hierarchies and granular access permissions. Allocate specific responsibilities to branch managers or dispatchers while maintaining a unified global view.' },
  { icon: ShieldAlert, title: 'Critical event management', desc: 'Respond instantly to overdue services, unauthorized vehicle use, or sudden financial spikes. Our dashboard prioritizes high-impact alerts.' },
  { icon: Gauge, title: 'Optimize asset utilization', desc: 'Strategically organize workloads based on live vehicle health data. Identify inoperable units early and redistribute tasks.' },
  { icon: TrendingUp, title: 'Data-driven asset renewal', desc: 'Use detailed breakdown analytics to evaluate vehicle ROI. Pinpoint high-mileage assets that have become financial liabilities.' }
];

const workflow = [
  { title: 'Compile a list of vehicles', desc: 'Catalog vehicle profiles, VINs, license plates, engine classifications, driver assignments, and fuel tank dimensions.' },
  { title: 'Define service frequency', desc: 'Configure automated triggers based on cumulative mileage (e.g. 5,000 km oil change), engine operating hours, or calendar dates.' },
  { title: 'Add services & tasks', desc: 'Assign work orders to authorized garages, log replacement parts, invoice amounts, and mechanic completion checklists.' },
  { title: 'Examine maintenance with reports', desc: 'Review total cost of ownership (TCO) dashboards, cost-per-kilometer trends, and predictive failure analysis reports.' }
];

const systemCapabilities = [
  'Availability of data regarding mileage, engine hours, services, and detailed information for each vehicle',
  'Automated service generation based on time, mileage, and engine hours for designated vehicles',
  'System registration of works: categories, timeframes, replacement parts, costs, and inspection outcomes',
  'Evaluation of services conducted across fleets, vehicle categories, and selected reporting periods',
  'Integration with ERP, accounting, and parts inventory systems via secure REST webhooks'
];

const telemetry = [
  { icon: Cable, title: 'Vehicle bus interface', desc: 'J1939 (heavy duty trucks), J1708, OBD-II (ISO 15765-4 CAN), K-Line.' },
  { icon: Gauge, title: 'Sensor input options', desc: 'RS232/RS485 digital probes, 0-10V analog inputs, 1-Wire iButton & RFID reader.' },
  { icon: RadioTower, title: 'Connectivity & failover', desc: '4G LTE Cat-1 / Cat-M1 with 2G fallback and offline flash memory for 100,000+ records.' }
];

const faqs = [
  {
    q: "Can maintenance be scheduled by kilometres, engine hours or date?",
    a: [
      "Yes. Service intervals can be triggered by cumulative mileage, engine operating hours or calendar dates, and the usage type can be set as an account default and changed for each vehicle. Automated service reminders are included from the Standard plan."
    ]
  },
  {
    q: "Where do engine hours come from?",
    a: [
      "From an engine-hour sensor configured on the tracker or from the vehicle’s CAN bus. The Moto hours and Summary machine hours reports show operating time per vehicle, so equipment can be serviced on actual use rather than distance alone."
    ]
  },
  {
    q: "Can I create my own service tasks and categories?",
    a: [
      "Yes. The system comes with standard tasks and categories that you can adapt to your fleet, for both in-house and outsourced maintenance. Each record can hold parts, costs and inspection results."
    ]
  },
  {
    q: "Can branch managers see only their own vehicles?",
    a: [
      "Yes. User hierarchies and access rights let you give each manager or dispatcher access to their own vehicles and functions, while head office keeps the full view."
    ]
  },
  {
    q: "Is CAN data available from every vehicle?",
    a: [
      "In most cases, but it depends on the make, model and year and on the tracker used. Send us the vehicle details and we will confirm which data can be read. CAN bus telemetry is part of the Premium plan."
    ]
  },
  {
    q: "Can I export data or connect it to other systems?",
    a: [
      "Yes. Reports can be exported to spreadsheets, and the OneGPS REST API lets developers connect fleet data to ERP, accounting or BI systems. API access is included from the Standard plan."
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
            <span>Fleet Management</span>
          </nav>
          <span class="eyebrow">Fleet management</span>
          <h1>Your fleet's efficiency and safety, in one place</h1>
          <p class="subtitle">
            From real-time GPS tracking to AI-driven fuel analytics, OneGPS provides the end-to-end
            visibility you need to reduce operational costs, eliminate unscheduled downtime, and scale.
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
          <span class="eyebrow">Maintenance &amp; control</span>
          <h2 class="section-title">Fleet maintenance and operational control</h2>
          <p class="lead">
            Fleet maintenance management: planning, monitoring, and expense tracking. Lower
            operational costs, prevent major breakdowns, and minimize time spent in service stations.
          </p>
        </div>
        <div class="split__media">
          <img :src="fleetMapImage" alt="OneGPS monitoring view with the fleet list and live map" width="1280" height="577" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Control every level of your fleet</h2>
          <p>Visibility and decisions for dispatchers, branch managers and finance alike.</p>
        </div>
        <div class="grid-4">
          <article v-for="item in capabilities" :key="item.title" v-reveal class="card">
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
          <h2 class="section-title">Operation of the fleet management system</h2>
          <p class="lead">Four connected workflows keep vehicles ready and operations transparent.</p>
          <ol class="steps" style="margin-top: 2rem;">
            <li v-for="step in workflow" :key="step.title">
              <div><strong>{{ step.title }}</strong>{{ step.desc }}</div>
            </li>
          </ol>
        </div>
        <div>
          <span class="eyebrow">System capabilities</span>
          <h2 class="section-title">Built for heavy trucks, equipment and light vehicles</h2>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li v-for="item in systemCapabilities" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Telemetry support</h2>
          <p>Engineered to interface with heavy trucks, construction equipment, and light commercial vehicles.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in telemetry" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>Fleet management FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <CTA
      title="Optimize your fleet today"
      text="Start managing your fleet more efficiently with customized telematics."
    />
  </div>
</template>
