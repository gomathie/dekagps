<script setup>
import CTA from '../../components/CTA.vue';
import FaqAccordion from '../../components/FaqAccordion.vue';
import {
  Bell, Camera, Eye, FileVideo, Gavel, History, MonitorPlay, ScanFace,
  ShieldCheck, Smartphone, UserCheck, Wifi
} from '@lucide/vue';
import DashcamView from '../../components/DashcamView.vue';
import roadHighwayImage from '../../../images/dashcam-road-open-highway.webp';
import roadTrucksImage from '../../../images/dashcam-road-trucks-ahead.webp';
import cabinDriverImage from '../../../images/dashcam-cabin-driver.webp';

const problems = [
  { icon: Gavel, title: 'Resolve disputed incidents', desc: 'When a collision or complaint is reported, review the road and cabin footage from that moment instead of relying on conflicting accounts.' },
  { icon: Eye, title: 'Catch distraction and fatigue', desc: 'AI cameras detect phone use, smoking, distraction and signs of fatigue, and alert you while the trip is still under way.' },
  { icon: ShieldCheck, title: 'Support insurance and liability claims', desc: 'Footage carries the date, time, GPS coordinates and speed, so the evidence you send to an insurer or authority is complete.' },
  { icon: Camera, title: 'Cover blind spots', desc: 'Add side and rear channels on trucks and buses to see what the driver could not, when reversing, turning or loading.' },
  { icon: UserCheck, title: 'Know who was driving', desc: 'Supported AI cameras identify the driver by face, so trips, events and scores are attributed to the right person.' },
  { icon: MonitorPlay, title: 'Check in without a phone call', desc: 'Open a live stream from any vehicle to confirm a delivery, a stop or the situation on site, from the office or your phone.' }
];

const dmsEvents = [
  'Driver distraction',
  'Phone use while driving',
  'Smoking in the cab',
  'Fatigue and drowsiness',
  'Seatbelt not fastened',
  'Driver identification by face (supported cameras)'
];

const adasEvents = [
  'Forward collision risk',
  'Lane departure',
  'Harsh braking',
  'Speeding, from the GPS tracker'
];

const features = [
  { icon: Wifi, title: 'Live streaming', desc: 'Watch one or several camera channels live. Streams stop automatically after a set time, so a forgotten window does not use up mobile data.' },
  { icon: FileVideo, title: 'HD or data-saving stream', desc: 'Choose the main stream for full quality or the sub-stream for lower bandwidth, separately for each camera.' },
  { icon: History, title: 'Video history', desc: 'Find recorded video by date and time, scrub with a timeline slider and change the playback speed.' },
  { icon: Bell, title: 'Event clips and alerts', desc: 'Recordings of AI safety events are stored on the server and linked to notifications and reports.' },
  { icon: Smartphone, title: 'Mobile app', desc: 'Camera previews, channel switching, sound, screenshots and full-screen playback in the OneGPS mobile app.' },
  { icon: ScanFace, title: 'GPS data on every frame', desc: 'The video overlay shows date, time, channel, coordinates and speed, and the map shows where each clip was recorded.' }
];

const hardware = [
  { title: '2-Channel Dashcam', price: 'GHC 1,550', desc: 'Road-facing and cabin cameras for cars and vans. The simplest way to add incident evidence.' },
  { title: '3-Channel AI Dashcam', price: 'GHC 1,950', desc: 'Three camera views with AI driver monitoring and ADAS alerts for distraction, fatigue and collision risk.' },
  { title: '4-Channel AI Mobile DVR', price: 'GHC 5,900', desc: 'Up to four cameras for trucks, buses and heavy equipment that need road, cabin, side and rear coverage.' }
];

const steps = [
  { title: 'Choose your cameras', desc: 'We match the number of channels and AI features to each vehicle type in your fleet.' },
  { title: 'Professional installation', desc: 'Certified technicians install and test the cameras anywhere in Ghana.' },
  { title: 'Set your alerts', desc: 'Pick which AI and GPS events notify you, and how: platform, e-mail or mobile app.' },
  { title: 'Watch, review and coach', desc: 'Use live video, history and event clips to resolve incidents and coach drivers with real examples.' }
];

const faqs = [
  {
    q: 'How does video telematics work?',
    a: [
      'A dashcam or mobile DVR records video from one to four cameras and sends it over the mobile network to the OneGPS platform. Video is shown together with the vehicle’s GPS data, so you can see where the vehicle was, how fast it was going and what the cameras recorded at that moment.'
    ]
  },
  {
    q: 'What triggers an alert or an event clip?',
    a: ['AI cameras analyse the driver and the road. Typical events are:'],
    list: [
      'Driver monitoring: distraction, phone use, smoking, fatigue and an unfastened seatbelt',
      'Road (ADAS): forward collision risk and lane departure',
      'Driving data: harsh braking and speeding'
    ],
    after: ['You choose which events send a notification. Recordings of these events are stored on the server and appear in reports.']
  },
  {
    q: 'Can I watch live video from my vehicles?',
    a: [
      'Yes. Open a live stream for one or several channels from the web platform or the mobile app. To control data use, streams stop after a set time, and each camera can use a lower-bandwidth sub-stream instead of the HD main stream.'
    ]
  },
  {
    q: 'How do I find footage of a past trip?',
    a: [
      'Select the vehicle, then the date and time. The video history player has a timeline slider and adjustable playback speed, and the mobile app can take screenshots of any frame.'
    ]
  },
  {
    q: 'Which camera option is right for my fleet?',
    a: [
      'A 2-channel dashcam (road and cabin) suits cars and vans. The 3-channel AI dashcam adds driver monitoring and ADAS alerts. The 4-channel AI mobile DVR covers trucks, buses and heavy equipment that need side and rear views. Prices are on the pricing page, and we can advise per vehicle type.'
    ]
  },
  {
    q: 'Do I need a separate GPS tracker?',
    a: [
      'Not always. If a vehicle already has a OneGPS tracker, the camera can be linked to the same unit: the tracker supplies the telemetry and the camera supplies the video, and you see both in one place.'
    ]
  },
  {
    q: 'What about driver privacy?',
    a: [
      'You decide which channels are installed in each vehicle, including whether to use a cabin camera. We recommend telling drivers which cameras are fitted and how footage is used, in line with your company policy.'
    ]
  },
  {
    q: 'What does video telematics cost?',
    a: [
      'Cameras are a one-time hardware purchase: GHC 1,550 for a 2-channel dashcam, GHC 1,950 for a 3-channel AI dashcam and GHC 5,900 for a 4-channel AI mobile DVR. Live video, AI alerts and event clips in the platform are part of the Premium plan.'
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
            <span>Video Telematics</span>
          </nav>
          <span class="eyebrow">Video telematics</span>
          <h1>AI dashcams that show what really happened</h1>
          <p class="subtitle">
            Road and cabin video, AI safety alerts and GPS data in one platform. Resolve incidents
            faster, coach drivers with real footage and protect your business from false claims.
          </p>
          <div class="hero-buttons">
            <router-link to="/book-a-demo" class="btn-primary btn-large">Book a Demo</router-link>
            <router-link to="/pricing" class="btn-secondary btn-large">See Dashcam Prices</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container split">
        <div>
          <span class="eyebrow">Video + GPS</span>
          <h2 class="section-title">See the road, not just the dot on the map</h2>
          <p class="lead">
            GPS tells you where a vehicle was. Video shows you why it stopped, how the driver
            reacted and who was at fault. OneGPS puts both on the same screen.
          </p>
          <ul class="check-list" style="margin-top: 1.75rem;">
            <li>Up to four cameras per vehicle: road, cabin, side and rear</li>
            <li>Date, time, coordinates and speed on every frame</li>
            <li>Live video and recorded history in the web platform and mobile app</li>
          </ul>
        </div>
        <DashcamView
          :src="roadHighwayImage"
          alt="Road-facing camera view of an open highway with the OneGPS video overlay"
          channel="CH1 · Road"
          time="2026-12-17 06:58:41"
          coords="N 5.6142°  W 0.1987°"
          :speed="84"
        />
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>The problems video telematics solves</h2>
          <p>Every incident has two sides. Video gives you the facts.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in problems" :key="item.title" v-reveal class="card">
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
          <span class="eyebrow">AI safety alerts</span>
          <h2>Alerts for the risks that cause accidents</h2>
          <p>AI cameras watch the driver and the road, and notify you when something needs attention.</p>
        </div>
        <div class="grid-2 video-frames">
          <figure v-reveal class="video-frame">
            <DashcamView
              :src="roadTrucksImage"
              alt="Road camera view of an oncoming truck in the vehicle's lane, marked as a forward collision risk"
              channel="CH1 · Road"
              time="2026-12-17 07:42:18"
              coords="N 5.5502°  W 0.4174°"
              :speed="68"
              event="Forward collision risk"
              :boxes="[
                { x: 36.5, y: 54, w: 11.5, h: 25, label: 'Vehicle in lane' },
                { x: 51.5, y: 56, w: 12, h: 23.5, tone: 'info' }
              ]"
            />
            <figcaption>ADAS: an alert and a saved clip when a collision risk is detected ahead.</figcaption>
          </figure>
          <figure v-reveal class="video-frame">
            <DashcamView
              :src="cabinDriverImage"
              alt="Cabin camera view of a driver with a face detection box, marked as identified"
              channel="CH2 · Cabin"
              time="2026-12-17 07:42:18"
              coords="N 5.5502°  W 0.4174°"
              :speed="68"
              event="Driver identified"
              tone="ok"
              :boxes="[{ x: 17, y: 15, w: 20.5, h: 37, label: 'Face ID' }]"
            />
            <figcaption>DMS: the cabin camera identifies the driver and watches for distraction and fatigue.</figcaption>
          </figure>
        </div>
        <div class="grid-2">
          <article v-reveal class="card">
            <h3>Driver monitoring (DMS)</h3>
            <ul class="check-list" style="margin-top: 1rem;">
              <li v-for="item in dmsEvents" :key="item">{{ item }}</li>
            </ul>
          </article>
          <article v-reveal class="card">
            <h3>Road and driving (ADAS + GPS)</h3>
            <ul class="check-list" style="margin-top: 1rem;">
              <li v-for="item in adasEvents" :key="item">{{ item }}</li>
            </ul>
            <p style="margin-top: 1.25rem;">
              Every event appears in reports, so you can see trends by driver and vehicle.
            </p>
            <router-link to="/driver-behavior" class="learn-more">Driver behavior scoring →</router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container">
        <div class="section-header">
          <h2>Live and recorded video, anywhere</h2>
          <p>Built for mobile networks: watch what you need without wasting data.</p>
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
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Hardware</span>
          <h2>Choose your camera setup</h2>
          <p>One-time hardware prices. Installation by certified technicians anywhere in Ghana.</p>
        </div>
        <div class="grid-3">
          <article v-for="item in hardware" :key="item.title" v-reveal class="card">
            <h3>{{ item.title }}</h3>
            <p class="video-price">{{ item.price }} <span>one-time</span></p>
            <p>{{ item.desc }}</p>
          </article>
        </div>
        <p class="video-note">
          Already have a OneGPS tracker? A camera can be linked to the same vehicle: the tracker
          keeps supplying telemetry and the camera adds video.
          <router-link to="/pricing" class="learn-more">All hardware prices →</router-link>
        </p>
      </div>
    </section>

    <section class="section-pad section-tint">
      <div class="container section-narrow">
        <span class="eyebrow">Getting started</span>
        <h2 class="section-title">From order to first video in four steps</h2>
        <ol class="steps" style="margin-top: 2rem;">
          <li v-for="step in steps" :key="step.title">
            <div><strong>{{ step.title }}</strong>{{ step.desc }}</div>
          </li>
        </ol>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-header">
          <h2>Video telematics FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <CTA
      title="See your fleet through the windshield"
      text="Book a demo and we will show you live video, AI alerts and event clips in the OneGPS platform."
    />
  </div>
</template>

<style scoped>
.video-frames {
  margin-bottom: 2rem;
}

.video-frame {
  margin: 0;
}

.video-frame figcaption {
  margin-top: 0.85rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.video-price {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--accent-gold);
  margin: 0.5rem 0 0.75rem;
}

.video-price span {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.video-note {
  max-width: 760px;
  margin: 2rem auto 0;
  text-align: center;
  color: var(--text-secondary);
}

.video-note .learn-more {
  display: inline-flex;
  margin-left: 0.35rem;
}
</style>
