'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

function runObserver() {
  if (typeof window === 'undefined') return

  // Activate CSS guard so only JS-observed elements are hidden
  document.documentElement.classList.add('reveal-js')

  if (!('IntersectionObserver' in window)) {
    // No IO — show everything immediately
    document.querySelectorAll<HTMLElement>('.reveal').forEach(el => el.classList.add('visible'))
    return
  }

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          io.unobserve(e.target)
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  )

  // Elements already in the viewport get .visible immediately (no flicker)
  document.querySelectorAll<HTMLElement>('.reveal:not(.visible)').forEach(el => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible')
    } else {
      io.observe(el)
    }
  })

  return () => io.disconnect()
}

export default function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    // Reset .visible on elements for the new page, then re-observe
    document.querySelectorAll<HTMLElement>('.reveal').forEach(el => el.classList.remove('visible'))
    // Small RAF so the new page's DOM is fully painted before we query
    const id = requestAnimationFrame(() => runObserver())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  // Handle bfcache restore (browser Back / Forward)
  useEffect(() => {
    function onPageShow(e: PageTransitionEvent) {
      if (e.persisted) {
        // Page was served from bfcache — reset and re-observe
        document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
          el.classList.remove('visible')
        })
        requestAnimationFrame(runObserver)
      }
    }
    window.addEventListener('pageshow', onPageShow)
    return () => window.removeEventListener('pageshow', onPageShow)
  }, [])

  return null
}
