<template>
  <section id="pricing" class="section-pad section-alt pricing-section">
    <div class="container">
      <div class="section-heading text-center mx-auto" style="max-width: 760px;" v-reveal>
        <span class="section-kicker">Pricing</span>
        <h2 class="section-title">Choose the plan that fits the size of your practice.</h2>
        <p class="section-lead">
          Monthly subscription only, priced in USD, aligned with the product concept in Task 1.
        </p>
      </div>

      <div class="row g-4 mt-2 align-items-stretch">
        <div v-for="(plan, index) in plans" :key="plan.name" class="col-lg-4" v-reveal="index * 120">
          <div class="price-card h-100 p-4 p-lg-5" :class="{ featured: plan.featured }">
            <div class="d-flex justify-content-between align-items-start gap-3">
              <div>
                <h3 class="h4 mb-1">{{ plan.name }}</h3>
                <p class="text-secondary mb-0">{{ plan.tagline }}</p>
              </div>
              <span v-if="plan.featured" class="badge rounded-pill badge-soft">Most popular</span>
            </div>

            <div class="price-display mt-4">
              <span class="currency">$</span>
              <span class="amount">{{ plan.price }}</span>
              <span class="period">/month</span>
            </div>

            <ul class="check-list mt-4">
              <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
            </ul>

            <a href="#top" class="btn w-100 mt-4" :class="plan.featured ? 'btn-glow' : 'btn-outline-light'">
              Subscribe to {{ plan.name }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const plans = [
  {
    name: 'Solo',
    price: '7',
    tagline: 'For one-person practices getting started',
    featured: false,
    features: ['1 booking page', 'Client intake form', 'Email reminders', 'Basic analytics']
  },
  {
    name: 'Pro',
    price: '19',
    tagline: 'For growing providers with more appointments',
    featured: true,
    features: ['Everything in Solo', 'WhatsApp reminders', 'Custom branding', 'Priority support']
  },
  {
    name: 'Studio',
    price: '39',
    tagline: 'For small clinics and premium service brands',
    featured: false,
    features: ['Everything in Pro', 'Multiple staff calendars', 'Advanced controls', 'Team-ready dashboard']
  }
]
</script>
