import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './styles/main.css'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

app.directive('reveal', {
  mounted(el, binding) {
    const delay = typeof binding.value === 'number' ? binding.value : 0
    el.classList.add('reveal')
    el.style.setProperty('--reveal-delay', `${delay}ms`)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.16 }
    )

    observer.observe(el)
    el.__observer = observer
  },
  unmounted(el) {
    el.__observer?.disconnect()
  }
})

app.mount('#app')
