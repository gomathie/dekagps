<script setup>
import CTA from '../../components/CTA.vue';
import FaqAccordion from '../../components/FaqAccordion.vue';
import { Activity, Car, Droplets, History, PieChart, ShieldCheck } from '@lucide/vue';
import fuelMonitoringImage from '../../../images/real-time-fuel-monitoring.webp';
import fuelReportsImage from '../../../images/fuel-fillings-and-drain-detection.webp';
import levelSensorImage from '../../../images/fleet-fuel-management-fuel-level-sensor.webp';
import consumptionSensorImage from '../../../images/fleet-fuel-management-fuel-consumption-sensor.webp';
import canBusImage from '../../../images/fleet-fuel-management-can-bus.webp';

const features = [
  { icon: ShieldCheck, title: 'Safeguard fuel against theft', desc: 'Implement fuel monitoring systems to identify irregularities and safeguard your assets.' },
  { icon: Car, title: 'Improve driving culture', desc: 'Combine fuel monitoring with driver behavior analysis to identify fuel-wasting habits.' },
  { icon: Droplets, title: 'Enhance fuel efficiency', desc: 'Immediate insights into fuel consumption trends. Detect inefficiencies and optimize usage.' },
  { icon: PieChart, title: 'Aerial perspective', desc: 'Track every litre of filled or used fuel and understand how it impacts the budget.' },
  { icon: Activity, title: 'Real-time control', desc: 'Track fuel consumption and current tank levels with just a few clicks.' },
  { icon: History, title: 'Past records', desc: 'Consistently review fuel data and pinpoint areas for improvement.' }
];

const sensors = [
  { img: levelSensorImage, title: 'Fuel level sensor', desc: 'Monitors the fuel level and its fluctuations in the tank. Interfaces with the GPS tracking device through a digital output.' },
  { img: consumptionSensorImage, title: 'Fuel consumption sensor', desc: "Monitors the amount of fuel flowing through a vehicle's fuel line. Widely used in rail, air, and maritime transportation." },
  { img: canBusImage, title: 'CAN bus integration', desc: "Transmits live fuel level information from the vehicle's onboard computer to the monitoring system. Simple to install and maintain." }
];

const faqs = [
  {
    q: "How does OneGPS detect fuel theft?",
    a: [
      "A fuel sensor reports the tank level continuously. When the level drops by more than the drain threshold you set, the system records a drain event, estimates the volume and marks the location on the map. A separate return-line check flags abnormal consumption while the vehicle is moving."
    ]
  },
  {
    q: "Which sensor do I need?",
    a: [
      "A capacitive fuel level sensor measures the level in the tank and is the usual choice for theft detection. A fuel consumption sensor measures the fuel flowing through the fuel line. Where the vehicle provides it, fuel data can also be read from the CAN bus without an extra sensor."
    ]
  },
  {
    q: "How accurate are the readings?",
    a: [
      "Each sensor is calibrated to the tank with a calibration table, and our digital fuel sensors are calibrated to ±1%. Smoothing and filtering settings remove small level changes caused by slopes or fuel movement, so they are not reported as drains."
    ]
  },
  {
    q: "How am I alerted to refuelling and drains?",
    a: [
      "Set up notifications for refuelling and drain events and receive them by e-mail, SMS or push notification on your phone. Each event is also listed in the fuel reports with its time, volume and location."
    ]
  },
  {
    q: "What does fuel monitoring cost?",
    a: [
      "Digital fuel sensors are a one-time purchase, installed by our technicians; current prices are on the pricing page. Fuel monitoring and drain alerts are included from the Standard plan."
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
            <span>Fuel Monitoring</span>
          </nav>
          <span class="eyebrow">Fuel management</span>
          <h1>Fuel monitoring for every vehicle in your fleet</h1>
          <p class="subtitle">
            Monitor fuel usage for each vehicle. Use fleet fuel tracking to lower expenses, decrease
            CO2 emissions, and encourage fuel-efficient practices.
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
          <span class="eyebrow">Live fuel data</span>
          <h2 class="section-title">See tank levels and consumption as they happen</h2>
          <p class="lead">
            Track fuel consumption and current tank levels with just a few clicks, with precise
            data for different vehicles regardless of landscape or project conditions.
          </p>
        </div>
        <div class="split__media">
          <img :src="fuelMonitoringImage" alt="OneGPS fuel monitoring dashboard" loading="lazy" />
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Fuel management features</h2>
          <p>Gain control over your fleet's fuel expenditure and consumption patterns.</p>
        </div>
        <div class="grid-3">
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
        <div class="split__media">
          <img :src="fuelReportsImage" alt="Fuel fillings and drain detection report" loading="lazy" />
        </div>
        <div>
          <span class="eyebrow">Analytics</span>
          <h2 class="section-title">Automated fuel reports and drain detection</h2>
          <p class="lead">
            The fleet fuel monitoring system offers details on fuel refills and withdrawals,
            including exact date, time, location, starting and ending fuel levels, and volume.
          </p>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li>Instant alerts for sudden fuel drops (siphoning or theft)</li>
            <li>Accurate tank level readings under all operational conditions</li>
            <li>Exportable audit logs for finance and tax reporting</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>How fuel data reaches you</h2>
          <p>Choose the right sensor setup for your vehicle models and operating environments.</p>
        </div>
        <div class="grid-3">
          <article v-for="sensor in sensors" :key="sensor.title" v-reveal class="card card--media">
            <img :src="sensor.img" :alt="sensor.title" loading="lazy" />
            <div class="card__body">
              <h3>{{ sensor.title }}</h3>
              <p>{{ sensor.desc }}</p>
            </div>
          </article>
        </div>
        <p class="text-center" style="margin-top: 2rem;">
          <router-link to="/pricing" class="btn-outline">See sensor prices</router-link>
        </p>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>Fuel monitoring FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <CTA
      title="Start saving on fuel today"
      text="Our specialists will show you how fuel tracking can transform your fleet."
    />
  </div>
</template>
