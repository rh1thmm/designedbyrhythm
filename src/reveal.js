import { animate, stagger } from 'framer-motion';

// Content remains visible without JavaScript. Focus and reduced motion always win.
export function initReveals() {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 if (reduced.matches || !('IntersectionObserver' in window)) return () => {};
 clearTimeout(window.revealFallback);
 const groups = [...document.querySelectorAll('[data-reveal-group]')];
 const reveal = group => group.querySelectorAll(':scope > [data-reveal]').forEach(item => item.classList.add('revealed')); 
 const animations = new Set();
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   observer.unobserve(entry.target);
   const items = [...entry.target.querySelectorAll(':scope > [data-reveal]')];
   if (!items.length || entry.target.contains(document.activeElement)) { reveal(entry.target); continue; }
   const animation = animate(items, { opacity: [0, 1], y: [22, 0], scale: [.985, 1] }, { type: 'spring', stiffness: 180, damping: 19, delay: stagger(.09) });
   reveal(entry.target);
   animations.add(animation);
   animation.then(() => animations.delete(animation));
  }
 }, { threshold: .08, rootMargin: '0px 0px -45% 0px' });
 groups.forEach(group => observer.observe(group));
 const finish = () => { groups.forEach(reveal); observer.disconnect(); animations.forEach(a => a.complete()); animations.clear(); };
 const focus = event => { for (const group of groups) if (group.contains(event.target)) { observer.unobserve(group); reveal(group); animations.forEach(a => a.complete()); } };
 document.addEventListener('focusin', focus);
 reduced.addEventListener('change', finish, { once: true });
 return () => { finish(); document.removeEventListener('focusin', focus); reduced.removeEventListener('change', finish); };
}
