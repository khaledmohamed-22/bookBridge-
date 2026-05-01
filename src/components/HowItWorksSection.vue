<template>
  <section id="workflow" class="section-pad section-alt">
    <div class="container">
      <div class="section-heading" v-reveal>
        <span class="section-kicker">How it works</span>
        <h2 class="section-title">Three simple steps from first visit to confirmed booking.</h2>
      </div>

      <div class="row g-4 mt-2">
        <div class="col-lg-4" v-reveal="80">
          <div class="step-card h-100 p-4">
            <div class="step-number">1</div>
            <h3 class="h5 mt-3">Create your page</h3>
            <p class="text-secondary mb-0">Set your service, pricing, working hours, and booking rules with a clean dashboard.</p>
          </div>
        </div>
        <div class="col-lg-4" v-reveal="160">
          <div class="step-card h-100 p-4">
            <div class="step-number">2</div>
            <h3 class="h5 mt-3">Capture client details</h3>
            <p class="text-secondary mb-0">Ask only what matters before the appointment, so the conversation starts with context.</p>
          </div>
        </div>
        <div class="col-lg-4" v-reveal="240">
          <div class="step-card h-100 p-4">
            <div class="step-number">3</div>
            <h3 class="h5 mt-3">Send reminders automatically</h3>
            <p class="text-secondary mb-0">Reduce missed sessions with email and WhatsApp reminders that go out on schedule.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
