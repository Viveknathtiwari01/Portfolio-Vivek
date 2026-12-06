/**
 * Smoothly scrolls to an in-page section by DOM id without adding a hash fragment to the URL.
 */
export function scrollToSection(sectionId: string): void {
  if (typeof window === 'undefined') return

  const target = document.getElementById(sectionId)
  if (!target) return

  const navbarOffset = sectionId === 'home' ? 0 : 64
  const targetTop = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - navbarOffset
  )

  window.scrollTo({ top: targetTop, behavior: 'smooth' })

  if (window.location.hash) {
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    )
  }
}
