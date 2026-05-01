<template>
  <div class="page-shell">
    <SiteNavbar />

    <main>
      <HeroSection />
      <TrustBar />
      <ProblemSolutionSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DemoPreviewSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </main>

    <SiteFooter />
  </div>
</template>

<script setup>
import SiteNavbar from './components/SiteNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import TrustBar from './components/TrustBar.vue'
import ProblemSolutionSection from './components/ProblemSolutionSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import DemoPreviewSection from './components/DemoPreviewSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import PricingSection from './components/PricingSection.vue'
import FaqSection from './components/FaqSection.vue'
import FinalCtaSection from './components/FinalCtaSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>
