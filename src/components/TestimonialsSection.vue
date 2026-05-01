<template>
  <section class="section-pad">
    <div class="container">
      <div class="section-heading" v-reveal>
        <span class="section-kicker">Social proof</span>
        <h2 class="section-title">The kind of feedback a solo provider wants to read before subscribing.</h2>
      </div>

      <div class="row g-4 mt-2">
        <div v-for="(item, index) in testimonials" :key="item.name" class="col-lg-4" v-reveal="index * 100">
          <div class="testimonial-card h-100 p-4">
            <div class="stars">★★★★★</div>
            <p class="mt-3 mb-4">“{{ item.quote }}”</p>
            <div class="d-flex align-items-center gap-3">
              <div class="avatar-circle">{{ item.initials }}</div>
              <div>
                <strong>{{ item.name }}</strong>
                <div class="text-secondary small">{{ item.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    initials: 'LN',
    name: 'Lina N.',
    role: 'Language tutor',
    quote: 'The page makes the booking process feel trustworthy and professional, which is exactly what I need before a client pays.'
  },
  {
    initials: 'AH',
    name: 'Ahmed H.',
    role: 'Career coach',
    quote: 'I like how simple the workflow feels. It explains the value first, then moves to pricing naturally.'
  },
  {
    initials: 'MS',
    name: 'Mona S.',
    role: 'Therapist',
    quote: 'The Arabic-first angle and reminder logic make the product feel tailored instead of generic.'
  }
]
</script>
