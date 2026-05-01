<template>
  <section id="benefits" class="section-pad">
    <div class="container">
      <div class="section-heading" v-reveal>
        <span class="section-kicker">Why BookBridge</span>
        <h2 class="section-title">A focused booking tool for people who work one client at a time.</h2>
        <p class="section-lead">
          Many scheduling products are either too broad, too expensive, or built for teams. BookBridge keeps the workflow simple, local, and conversion-friendly.
        </p>
      </div>

      <div class="row g-4 mt-1">
        <div class="col-md-6" v-reveal="100">
          <div class="glass-card h-100 p-4">
            <div class="icon-badge">01</div>
            <h3 class="h4 mt-3">The problem</h3>
            <p class="mb-0 text-secondary">
              Solo providers spend time confirming appointments manually, chasing details through chat apps, and dealing with no-shows that break their day.
            </p>
          </div>
        </div>
        <div class="col-md-6" v-reveal="180">
          <div class="glass-card h-100 p-4">
            <div class="icon-badge accent">02</div>
            <h3 class="h4 mt-3">The solution</h3>
            <p class="mb-0 text-secondary">
              BookBridge combines booking links, client intake, and reminders in one clean flow that feels natural for Arabic-speaking users.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
