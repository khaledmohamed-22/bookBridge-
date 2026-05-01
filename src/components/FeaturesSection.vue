<template>
  <section class="section-pad">
    <div class="container">
      <div class="section-heading" v-reveal>
        <span class="section-kicker">Core value</span>
        <h2 class="section-title">Everything your booking experience needs — without the clutter.</h2>
      </div>

      <div class="row g-4 mt-2">
        <div v-for="(item, index) in features" :key="item.title" class="col-md-6 col-lg-4" v-reveal="index * 80">
          <div class="feature-card h-100 p-4">
            <div class="feature-icon">{{ item.icon }}</div>
            <h3 class="h5 mt-3">{{ item.title }}</h3>
            <p class="text-secondary mb-0">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    icon: 'AR',
    title: 'Arabic-first experience',
    text: 'A clear booking flow that feels local, familiar, and easy to understand for MENA clients.'
  },
  {
    icon: 'RD',
    title: 'Reminder automation',
    text: 'Reduce no-shows with scheduled reminders through email and WhatsApp workflows.'
  },
  {
    icon: 'CF',
    title: 'Client intake form',
    text: 'Collect the exact details you need before the session starts, without extra back-and-forth.'
  },
  {
    icon: 'PG',
    title: 'Premium booking page',
    text: 'Present services with polished sections, trust badges, and conversion-focused copy.'
  },
  {
    icon: 'AN',
    title: 'Subtle motion',
    text: 'Smooth hover states and reveal animations make the page feel modern and intentional.'
  },
  {
    icon: '$$',
    title: 'Simple subscription model',
    text: 'Monthly pricing only, with no free tier, designed to support recurring revenue from day one.'
  }
]
</script>
