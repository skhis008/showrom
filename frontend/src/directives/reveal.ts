import type { Directive } from 'vue'

type RevealValue = number | { delay?: number; threshold?: number } | undefined

interface RevealElement extends HTMLElement {
  _revealObserver?: IntersectionObserver
}

const reveal: Directive<RevealElement, RevealValue> = {
  mounted(el, binding) {
    el.classList.add('reveal')

    const value = binding.value
    const delay = typeof value === 'number' ? value : value?.delay
    const threshold = typeof value === 'object' && value?.threshold != null ? value.threshold : 0.12

    if (typeof delay === 'number' && delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    el._revealObserver = observer
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}

export default reveal
