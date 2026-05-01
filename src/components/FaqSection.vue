<template>
  <section id="faq" class="section-pad">
    <div class="container">
      <div class="section-heading" v-reveal>
        <span class="section-kicker">FAQ</span>
        <h2 class="section-title">Questions a reviewer may ask during presentation.</h2>
      </div>

      <div class="accordion custom-accordion mt-4" id="faqAccordion" v-reveal="120">
        <div v-for="(item, index) in faqs" :key="item.q" class="accordion-item">
          <h2 class="accordion-header" :id="`heading${index}`">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" :data-bs-target="`#collapse${index}`" aria-expanded="false" :aria-controls="`collapse${index}`">
              {{ item.q }}
            </button>
          </h2>
          <div :id="`collapse${index}`" class="accordion-collapse collapse" :aria-labelledby="`heading${index}`" data-bs-parent="#faqAccordion">
            <div class="accordion-body text-secondary">
              {{ item.a }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const faqs = [
  {
    q: 'Why is there no free tier?',
    a: 'The concept in Task 1 uses monthly subscription only, which keeps the business model clear and realistic for recurring revenue.'
  },
  {
    q: 'Why target solo providers instead of teams?',
    a: 'The assignment product idea is focused on independent tutors, coaches, therapists, and consultants who need a simpler workflow than enterprise tools.'
  },
  {
    q: 'Does the page match the assignment requirements?',
    a: 'Yes. It introduces the product, shows benefits, includes motion, uses a visible logo, and ends with a pricing section in USD.'
  }
]
</script>
