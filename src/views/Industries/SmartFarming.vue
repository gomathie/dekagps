<script setup>
import CTA from '../../components/CTA.vue';
import { BarChart3, Clock, Fuel, Thermometer, Tractor, Wrench } from '@lucide/vue';
import fieldsImage from '../../../images/field-cultivations.webp';
import analyticsImage from '../../../images/fields-and-crops.webp';

const features = [
  { icon: Tractor, title: 'Field activity tracking', desc: 'Monitor every field operation in real time. Track plowing, planting, spraying, and harvesting routes to ensure total coverage without costly overlaps.' },
  { icon: Wrench, title: 'Equipment management', desc: 'Protect your agricultural machinery. Schedule maintenance on actual engine hours rather than calendar days to avoid breakdowns during peak seasons.' },
  { icon: Thermometer, title: 'Environmental monitoring', desc: 'Add sensors for ambient temperature, soil moisture, and humidity, and use the data to plan watering and fertilization.' },
  { icon: Fuel, title: 'Fuel optimization', desc: 'Stop agricultural fuel theft and reduce waste. Tank sensors monitor fuel levels 24/7 and alert you to sudden drops or inefficient operating rates.', to: '/fuel-monitoring' },
  { icon: BarChart3, title: 'Performance analytics', desc: 'Turn farm data into reports comparing yields, machine utilization, and operator efficiency across different plots of land.' },
  { icon: Clock, title: 'Work hour tracking', desc: 'Track operator hours, verify timesheets, and allocate labor based on real-time field activity.' }
];

const benefits = [
  'Increase crop yields and field productivity through precision agriculture',
  'Reduce equipment downtime and prevent breakdowns with planned maintenance',
  'Lower farming overhead by optimizing fuel, water, and fertilizer usage',
  'Track, verify, and document all seasonal field activities automatically',
  'Make confident, data-driven decisions that improve profitability year after year'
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
            <router-link to="/industries">Industries</router-link>
            <span>/</span>
            <span>Smart Farming</span>
          </nav>
          <span class="eyebrow">Agriculture</span>
          <h1>Smart farming solutions</h1>
          <p class="subtitle">
            A straightforward yet powerful solution for the agribusiness sector, managing field
            activities through telematics data.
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
          <span class="eyebrow">Agritech</span>
          <h2 class="section-title">Field activities and telematics management</h2>
          <p class="lead">
            Monitor plowing, harvesting, and cultivation cycles in real time. Calculate the exact
            area covered, track fuel rates across tractors, and prevent machinery misuse.
          </p>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li>Field mapping and boundary geofences</li>
            <li>Engine hour tracking for preventive maintenance</li>
            <li>Real-time fuel siphoning and wastage detection</li>
          </ul>
        </div>
        <div class="split__media">
          <img :src="fieldsImage" alt="OneGPS field cultivation view" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Built for the way farms work</h2>
          <p>Machinery, fuel, people and fields in one view.</p>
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

    <section class="section-pad">
      <div class="container split">
        <div class="split__media">
          <img :src="analyticsImage" alt="OneGPS agro analytics by field and crop" loading="lazy" />
        </div>
        <div>
          <span class="eyebrow">Agro analytics</span>
          <h2 class="section-title">Actionable agro analytics</h2>
          <p class="lead">
            Generate detailed operational reports by season, machinery type, or field plot. Compare
            operator performance and maximize harvest yields.
          </p>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container section-narrow">
        <div class="section-header">
          <h2>Key benefits for agribusiness</h2>
        </div>
        <ul class="check-list check-list--2col">
          <li v-for="benefit in benefits" :key="benefit">{{ benefit }}</li>
        </ul>
      </div>
    </section>

    <CTA
      title="Modernize your farm operations"
      text="Get precise, data-driven insights for your agricultural fleet."
    />
  </div>
</template>
