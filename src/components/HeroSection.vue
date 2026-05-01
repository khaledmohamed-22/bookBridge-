<template>
  <header id="top" class="hero-section">
    <div class="container position-relative">
      <div class="hero-orb orb-one"></div>
      <div class="hero-orb orb-two"></div>

      <div class="row align-items-center g-5 py-4 py-lg-5">
        <div class="col-lg-6" v-reveal>
          <span class="eyebrow mb-3 d-inline-flex align-items-center gap-2">
            <span class="eyebrow-dot"></span>
            Built for tutors, coaches, therapists, and solo experts in MENA
          </span>
          <h1 class="display-4 fw-bold hero-title">
            Turn bookings into a premium client experience.
          </h1>
          <p class="lead hero-copy mt-4">
            BookBridge gives solo service providers an Arabic-first booking page, client intake, and automated reminders — so fewer appointments are missed and less time is spent on manual coordination.
          </p>

          <div class="d-flex flex-wrap gap-3 mt-4">
            <a href="#pricing" class="btn btn-glow btn-lg px-4">Start subscription</a>
            <a href="#demo" class="btn btn-outline-light btn-lg px-4">See the product flow</a>
          </div>

          <div class="hero-points mt-4">
            <div class="hero-point">
              <strong>$7</strong>
              <span>Solo plan</span>
            </div>
            <div class="hero-point">
              <strong>Arabic-first</strong>
              <span>Local-friendly UX</span>
            </div>
            <div class="hero-point">
              <strong>24/7</strong>
              <span>Booking capture</span>
            </div>
          </div>
        </div>

        <div class="col-lg-6" v-reveal="120">
          <div class="hero-card">
            <div class="hero-card-header">
              <div>
                <p class="small text-uppercase text-secondary mb-1">Live booking page</p>
                <h2 class="h5 mb-0">BookBridge Studio — Dr. Sara Ahmed</h2>
              </div>
              <span class="badge rounded-pill badge-soft">Available today</span>
            </div>

            <div class="hero-card-body">
              <div class="profile-strip">
                <div class="profile-avatar">SA</div>
                <div>
                  <strong>15-minute consultation</strong>
                  <p class="mb-0 text-secondary">Arabic and English support, automatic reminders, secure intake form.</p>
                </div>
              </div>

              <div class="booking-grid mt-4">
                <div class="booking-card active">10:00</div>
                <div class="booking-card">10:30</div>
                <div class="booking-card">11:00</div>
                <div class="booking-card">11:30</div>
              </div>

              <div class="mini-form mt-4">
                <div class="mini-field">
                  <label>Client name</label>
                  <div>Omar Hassan</div>
                </div>
                <div class="mini-field">
                  <label>Phone / WhatsApp</label>
                  <div>+20 1X XXX XXX XX</div>
                </div>
                <div class="mini-field">
                  <label>Reason for booking</label>
                  <div>Career coaching session</div>
                </div>
              </div>

              <div class="hero-callout mt-4">
                <div>
                  <small class="text-secondary d-block">Automatic reminder</small>
                  <strong>Sent 24 hours before the session</strong>
                </div>
                <span class="pill-chip">Reduces no-shows</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
