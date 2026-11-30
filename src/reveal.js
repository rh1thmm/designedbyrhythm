// Keep content available without JavaScript, and reveal it immediately on focus.
export function initReveals() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return () => {};

  clearTimeout(window.revealFallback);
  const groups = [...document.querySelectorAll('[data-reveal-group]')];
  const animations = new Set();
  const itemsIn = group => [...group.querySelectorAll(':scope > [data-reveal]')];
  const reveal = group => itemsIn(group).forEach(item => item.classList.add('revealed'));

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const items = itemsIn(entry.target);
      if (entry.target.contains(document.activeElement)) {
        reveal(entry.target);
        continue;
      }
      items.forEach((item, index) => {
        // Large artwork only fades: translating entire image layers can stutter on phones.
        const artwork = item.matches('.artwork, .showcase-art, .not-found-art');
        const frames = artwork
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, transform: 'translate3d(0, 18px, 0)' },
              { opacity: 1, transform: 'translate3d(0, -3px, 0)', offset: 0.7 },
              { opacity: 1, transform: 'translate3d(0, 0, 0)' },
            ];
        item.classList.add('revealed');
        if (typeof item.animate !== 'function') return;
        const animation = item.animate(frames, {
          duration: 550,
          delay: index * 90,
          easing: 'cubic-bezier(.22, 1, .36, 1)',
          fill: 'both',
        });
        animations.add(animation);
        animation.onfinish = () => { animations.delete(animation); animation.cancel(); };
      });
    }
  }, { threshold: .08, rootMargin: '0px 0px -45% 0px' });

  groups.forEach(group => observer.observe(group));
  const finish = () => {
    groups.forEach(reveal);
    observer.disconnect();
    animations.forEach(animation => animation.cancel());
    animations.clear();
  };
  const focus = event => {
    for (const group of groups) {
      if (!group.contains(event.target)) continue;
      observer.unobserve(group);
      reveal(group);
      itemsIn(group).forEach(item => item.getAnimations().forEach(animation => {
        if (animations.delete(animation)) animation.cancel();
      }));
    }
  };
  document.addEventListener('focusin', focus);
  reduced.addEventListener('change', finish, { once: true });
  return () => {
    finish();
    document.removeEventListener('focusin', focus);
    reduced.removeEventListener('change', finish);
  };
}
