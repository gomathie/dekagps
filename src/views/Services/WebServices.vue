<script setup>
import CTA from '../../components/CTA.vue';
import { AppWindow, Code2, Globe, LifeBuoy, ShoppingCart } from '@lucide/vue';

const services = [
  { icon: Globe, title: 'Custom website development', desc: 'Responsive, SEO-ready websites built to engage and convert.' },
  { icon: AppWindow, title: 'Web application development', desc: 'Cloud-based apps designed for scale and performance.' },
  { icon: ShoppingCart, title: 'E-commerce solutions', desc: 'Integrated online stores with secure payments and real-time inventory.' },
  { icon: Code2, title: 'API development & integration', desc: 'Connect your systems with scalable, secure REST and GraphQL APIs.' },
  { icon: LifeBuoy, title: 'Maintenance & support', desc: 'Ongoing updates, security patches, and performance monitoring.' }
];

const industries = [
  'E-commerce & Retail',
  'Logistics & Transportation',
  'Healthcare',
  'Startups & Tech Firms',
  'Real Estate',
  'Education'
];

const process = [
  { title: 'Discovery', desc: 'Understanding your goals and audience.' },
  { title: 'Design', desc: 'Wireframes and prototypes for a clear vision.' },
  { title: 'Development', desc: 'Clean, modern code using best practices.' },
  { title: 'Testing', desc: 'Speed, security, and cross-device compatibility.' },
  { title: 'Launch', desc: 'Go live with confidence and precision.' },
  { title: 'Support', desc: 'We are here to help after launch.' }
];

const reasons = [
  'Experienced full-stack developers and designers',
  'Agile, client-focused approach',
  'Scalable solutions for growth',
  'High-speed hosting and strong security',
  'Transparent communication and timelines'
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
            <span>Web Services</span>
          </nav>
          <span class="eyebrow">Web services</span>
          <h1>Build, launch, and scale with confidence</h1>
          <p class="subtitle">
            Custom web development, fast deployment, and secure, scalable solutions tailored to
            your business goals.
          </p>
          <div class="hero-buttons">
            <router-link to="/contact" class="btn-primary btn-large">Start a Project</router-link>
            <router-link to="/book-a-demo" class="btn-secondary btn-large">Book a Call</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container split">
        <div>
          <span class="eyebrow">Modern engineering</span>
          <h2 class="section-title">Digital experiences that drive measurable growth</h2>
          <p class="lead">
            From enterprise portals to e-commerce storefronts and custom cloud applications, our
            engineering team builds fast, intuitive, and responsive web platforms.
          </p>
        </div>
        <div class="metric-strip">
          <div class="metric"><strong>100%</strong><span>Mobile responsive</span></div>
          <div class="metric"><strong>Speed</strong><span>Core Web Vitals</span></div>
          <div class="metric"><strong>SEO</strong><span>Built for ranking</span></div>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>What we build</h2>
          <p>Websites, applications and integrations, delivered and maintained by one team.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in services" :key="item.title" v-reveal class="card">
            <span class="card__icon" aria-hidden="true"><component :is="item.icon" :size="24" /></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
          <article v-reveal class="card">
            <h3>Industries we serve</h3>
            <ul class="check-list" style="margin-top: 1rem;">
              <li v-for="industry in industries" :key="industry">{{ industry }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container split">
        <div>
          <span class="eyebrow">Our process</span>
          <h2 class="section-title">From idea to launch in six steps</h2>
          <ol class="steps" style="margin-top: 2rem;">
            <li v-for="step in process" :key="step.title">
              <div><strong>{{ step.title }}</strong>{{ step.desc }}</div>
            </li>
          </ol>
        </div>
        <div>
          <span class="eyebrow">Why OneGPS</span>
          <h2 class="section-title">Why choose OneGPS web services</h2>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li v-for="reason in reasons" :key="reason">{{ reason }}</li>
          </ul>
        </div>
      </div>
    </section>

    <CTA
      title="Let's build something great together"
      text="From concept to code, we deliver web solutions that drive real business results."
      to="/contact"
      label="Start a Project"
      secondary-to="/book-a-demo"
      secondary-label="Book a Call"
    />
  </div>
</template>
