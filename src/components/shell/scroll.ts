/** Scrolls to an element by id, smoothly unless the visitor prefers reduced motion. */
export function scrollToId(id: string, offset = 0): void {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY + offset,
    behavior: reduced ? 'auto' : 'smooth',
  });
}
