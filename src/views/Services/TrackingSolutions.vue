<script setup>
import CTA from '../../components/CTA.vue';
</script>

<template>
  <div class="service-page">
    <header class="service-hero">
      <div class="hero-content">
        <div class="badge">TRACKING</div>
        <h1>Real-Time Tracking <span class="highlight-gradient">Solutions</span></h1>
        <p class="subtitle">Real-time GPS tracking solutions for vehicles, assets, and personnel—engineered for control, efficiency, and security.</p>
        <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
      </div>
      <div class="hero-visual">
         <img src="../../../images/real-time-vehicle-tracking.webp" alt="Tracking Solutions" class="main-image">
      </div>
    </header>

    <section class="service-section alternate-bg">
      <div class="container text-center">
        <h2>Tracking Solutions</h2>
        <p class="subtitle">Tailored tracking configurations for any moving or stationary asset.</p>
        
        <div class="grid-3">
          <div class="benefit-card">
            <h3>Vehicle Tracking</h3>
            <p>Real-time location monitoring, speed analysis, route history playback, fuel consumption metrics, and comprehensive driver behavior analytics designed for any vehicle type.</p>
          </div>
          <div class="benefit-card">
            <h3>Asset Tracking</h3>
            <p>Monitor the exact location of valuable equipment, generators, or goods in transit. Utilize advanced geo-fencing and receive instant movement or tamper alerts.</p>
          </div>
          <div class="benefit-card">
            <h3>Fleet Management</h3>
            <p>A robust, centralized platform for dispatch coordination, automated maintenance scheduling, compliance tracking, and deep-dive operational analytics reporting.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="service-section">
      <div class="container layout-grid reverse">
        <div class="text-content">
          <span class="badge">LIVE VISIBILITY</span>
          <h2>Complete Control Over Remote Operations</h2>
          <p>From central dispatch consoles to mobile field apps, OneGPS equips operators with instant telemetry, automated speed breach alerts, and intelligent geofence controls.</p>
          <div class="stats-row" style="margin-top: 2rem;">
            <div class="stat-item highlight-box">
              <span class="stat-label bold">99.9% Uptime</span>
              <p class="small-text">Reliable satellite & cellular fallback connections.</p>
            </div>
            <div class="stat-item highlight-box">
              <span class="stat-label bold">Instant Alerts</span>
              <p class="small-text">SMS, email & push notification dispatch.</p>
            </div>
          </div>
        </div>
        <div class="visual-content">
           <img src="../../../images/freepik__adjust__45541.webp" alt="Remote Operations" style="width: 100%; border-radius: 12px;">
        </div>
      </div>
    </section>

    <section class="service-section alternate-bg">
      <div class="container text-center">
        <h2>Core Features</h2>
        <p class="subtitle">Everything you need to monitor, control, and protect.</p>
        
        <div class="grid-3">
          <div class="dark-card">
            <h3>Real-Time GPS Tracking</h3>
            <p>Gain instant, second-by-second visibility into your entire fleet or asset inventory from any device.</p>
          </div>
          <div class="dark-card">
            <h3>Geofencing</h3>
            <p>Establish virtual perimeters and automatically trigger alerts the moment an asset enters or leaves a designated safe zone.</p>
          </div>
          <div class="dark-card">
            <h3>Route Optimization</h3>
            <p>Calculate and dispatch the smartest, most efficient paths to reduce mileage, cut fuel costs, and ensure faster delivery times.</p>
          </div>
          <div class="dark-card">
            <h3>Driver Behavior Monitoring</h3>
            <p>Protect your vehicles by monitoring and scoring drivers on speeding, harsh braking, rapid cornering, and excessive idling.</p>
          </div>
          <div class="dark-card">
            <h3>Reporting & Analytics</h3>
            <p>Generate custom dashboards and schedule automated reports to track ROI, fuel usage, and overall fleet performance.</p>
          </div>
          <div class="dark-card">
            <h3>Mobile App</h3>
            <p>Stay connected on the go with our fully-featured iOS and Android mobile applications, bringing fleet control to your pocket.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="service-section">
      <div class="container text-center">
        <h2>How It Works</h2>
        
        <div class="workflow-steps">
          <div class="step">
            <div class="step-number">01</div>
            <h3>Install Trackers</h3>
            <p>Our certified engineers covertly install high-precision, tamper-proof GPS trackers on your vehicles, heavy assets, or specialized personnel equipment.</p>
          </div>
          <div class="step">
            <div class="step-number">02</div>
            <h3>Connect Platform</h3>
            <p>The hardware automatically connects to the OneGPS cloud platform, initiating a secure, encrypted stream of real-time telemetry data.</p>
          </div>
          <div class="step">
            <div class="step-number">03</div>
            <h3>Track & Monitor</h3>
            <p>Log in via our intuitive web portal or mobile app to immediately begin tracking movements, monitoring engine health, and viewing live maps.</p>
          </div>
          <div class="step">
            <div class="step-number">04</div>
            <h3>Act on Data</h3>
            <p>Utilize automated alerts, predictive maintenance reports, and driver scores to make immediate decisions that boost safety and profitability.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="service-section alternate-bg">
      <div class="container text-center">
        <h2>Benefits of OneGPS Tracking</h2>
        
        <div class="checklist dual-column">
          <div class="check-item">
            <span class="check-icon">✓</span>
            <p>Achieve complete asset visibility and drastically reduce the risk of theft or unauthorized use</p>
          </div>
          <div class="check-item">
            <span class="check-icon">✓</span>
            <p>Significantly lower operational costs by cutting unnecessary fuel burn and optimizing maintenance</p>
          </div>
          <div class="check-item">
            <span class="check-icon">✓</span>
            <p>Enhance driver safety, enforce corporate driving policies, and ensure regulatory compliance</p>
          </div>
          <div class="check-item">
            <span class="check-icon">✓</span>
            <p>Make rapid, informed business decisions backed by real-time telematics data and historical analytics</p>
          </div>
          <div class="check-item">
            <span class="check-icon">✓</span>
            <p>Increase customer trust and satisfaction with precise dispatching and highly accurate arrival times</p>
          </div>
        </div>
      </div>
    </section>
    
    <section class="cta-section">
      <div class="cta-box glass-panel">
        <h2>Gain Full Control of Your Moving World</h2>
        <p>Take the first step toward smarter tracking today.</p>
        <div class="cta-buttons">
           <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.service-hero {
  padding: 8rem 2rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}
.badge {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 1rem;
  color: var(--text-muted);
}
.main-image {
  width: 100%;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
}
.service-section {
  padding: 6rem 2rem;
}
.alternate-bg {
  background: var(--bg-darker);
}
.container {
  max-width: 1200px;
  margin: 0 auto;
}
.text-center {
  text-align: center;
}
.layout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}
.grid-3 {
  gap: 2rem;
  margin-top: 3rem;
}
.benefit-card, .dark-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  padding: 2rem;
  border-radius: 12px;
  text-align: left;
}
.dark-card {
  background: rgba(0, 0, 0, 0.3);
}
/* Emoji clip-art icons were removed in favour of a gold accent rule so the
   legacy service pages match the design system of the rest of the site. */
.benefit-card h3::before,
.dark-card h3::before {
  content: '';
  display: block;
  width: 34px;
  height: 3px;
  border-radius: 2px;
  background: var(--accent-gold);
  margin-bottom: 1rem;
}
.highlight-box {
  background: rgba(255, 255, 255, 0.05);
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid var(--primary-color);
  margin-bottom: 1rem;
}
.bold {
  font-weight: bold;
  color: var(--text-primary);
  display: block;
  margin-bottom: 0.5rem;
}
.small-text {
  font-size: 0.9rem;
  color: var(--text-muted);
}
.workflow-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem;
  margin-top: 4rem;
}
.step {
  text-align: center;
}
.step-number {
  width: 60px;
  height: 60px;
  background: var(--primary-color);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 auto 1rem;
}
.checklist {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 3rem;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}
.dual-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.check-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  text-align: left;
  background: var(--glass-bg);
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid var(--glass-border);
}
.check-icon {
  color: var(--accent-gold);
  font-weight: bold;
  margin-top: 2px;
}
@media (max-width: 768px) {
  .service-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
    padding: 7rem 1.25rem 3rem;
  }
  .layout-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
  .dual-column {
    grid-template-columns: 1fr;
  }
}

/* Four steps: 4 columns, then 2, then 1, so no step sits alone on a row. */
@media (max-width: 1024px) {
  .workflow-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .workflow-steps {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
