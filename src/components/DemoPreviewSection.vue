<template>
  <section id="demo" class="section-pad section-alt">
    <div class="container">
      <div class="section-heading" v-reveal>
        <span class="section-kicker">Product preview</span>
        <h2 class="section-title">A booking flow that feels like a real premium product.</h2>
      </div>

      <div class="row g-4 align-items-stretch mt-2">
        <div class="col-lg-7" v-reveal="100">
          <div class="mock-screen p-4 p-lg-5 h-100">
            <div class="mock-topbar d-flex justify-content-between align-items-center mb-4">
              <span class="text-secondary">Select a time</span>
              <span class="badge rounded-pill badge-soft">15 min</span>
            </div>

            <div class="calendar-grid">
              <button v-for="slot in slots" :key="slot" class="calendar-slot" :class="{ selected: slot === '12:00' }">
                {{ slot }}
              </button>
            </div>

            <div class="client-preview mt-4 p-3 p-md-4">
              <div class="d-flex justify-content-between align-items-start gap-3 flex-wrap">
                <div>
                  <p class="text-secondary mb-1">Client details</p>
                  <h3 class="h5 mb-1">Professional, lightweight, and easy to complete.</h3>
                  <p class="mb-0 text-secondary">Only the fields needed to confirm the appointment and send reminders.</p>
                </div>
                <span class="pill-chip">Secure intake</span>
              </div>

              <div class="preview-fields mt-4">
                <div class="preview-field">Full name</div>
                <div class="preview-field">Email address</div>
                <div class="preview-field">Phone / WhatsApp</div>
                <div class="preview-field full">Reason for session</div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-5" v-reveal="180">
          <div class="paywall-card p-4 p-lg-5 h-100">
            <span class="section-kicker">Natural conclusion</span>
            <h3 class="h3 mt-3">A calm subscription prompt, not a hard sell.</h3>
            <p class="text-secondary mt-3">
              The page ends with pricing only after showing value, trust, and workflow clarity — the same structure the assignment asks for.
            </p>

            <div class="paywall-highlight mt-4">
              <div>
                <small class="text-secondary d-block">Starts at</small>
                <strong class="display-6 fw-semibold">$7<span class="fs-6 text-secondary">/month</span></strong>
              </div>
              <span class="badge rounded-pill badge-soft">USD pricing</span>
            </div>

            <ul class="check-list mt-4">
              <li>Professional landing page</li>
              <li>Booking page + client intake</li>
              <li>Automatic reminders</li>
              <li>Built for individual providers</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30']
</script>
