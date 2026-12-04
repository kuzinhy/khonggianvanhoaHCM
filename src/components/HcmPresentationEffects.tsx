// Adapted from Lucian UX/UI Prompt #050 and #251 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#251
import React, { useEffect } from 'react';

/** Small, scoped enhancements: all content remains visible without motion support. */
export const HcmPresentationEffects: React.FC<{ section: string }> = ({ section }) => {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hcm-app');
    if (!root) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
    const animations = new Set<Animation>();
    const marked = new Set<HTMLElement>();
    const observed = new WeakSet<Element>();
    let liveCard: HTMLElement | null = null;
    let frame = 0;
    let x = 0, y = 0;
    const selector = '.hcm-home-destination, .hcm-home-recommendations>a, .hcm-home-news-grid>article, .hcm-interior-content article';
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer?.unobserve(entry.target);
        if (preference.matches || !entry.target.animate) return;
        const element = entry.target as HTMLElement;
        const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
        const delay = Math.min(Math.max(0, siblings.indexOf(element)) % 4 * 70, 210);
        const animation = element.animate([
          { opacity: .25, translate: '0 26px', scale: '.97' },
          { opacity: 1, translate: '0 0', scale: '1' },
        ], { duration: 700, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: .08, rootMargin: '0px 0px -24px 0px' }) : null;
    const discover = () => {
      root.querySelectorAll<HTMLElement>(selector).forEach(element => {
        if (observed.has(element) || element.closest('.fixed,.leaflet-container') || element.querySelector('.fixed,canvas,video,iframe')) return;
        observed.add(element);
        element.classList.add('hcm-motion-card'); marked.add(element);
        observer?.observe(element);
      });
    };
    discover();
    // Covers lazy content and filtering without observing style updates from pointer effects.
    const mutations = new MutationObserver(discover);
    mutations.observe(root, { childList: true, subtree: true });
    const reset = () => {
      liveCard?.classList.remove('hcm-motion-live');
      liveCard?.style.removeProperty('--motion-rx'); liveCard?.style.removeProperty('--motion-ry');
      liveCard = null;
    };
    const move = (event: PointerEvent) => {
      if (preference.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
      const target = event.target as HTMLElement;
      const card = target.closest<HTMLElement>('.hcm-motion-card');
      if (card !== liveCard) { reset(); liveCard = card; liveCard?.classList.add('hcm-motion-live'); }
      if (!liveCard || frame) return;
      x = event.clientX; y = event.clientY;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!liveCard) return;
        const bounds = liveCard.getBoundingClientRect();
        const px = Math.max(0, Math.min(1, (x - bounds.left) / bounds.width));
        const py = Math.max(0, Math.min(1, (y - bounds.top) / bounds.height));
        liveCard.style.setProperty('--motion-x', `${px * 100}%`);
        liveCard.style.setProperty('--motion-y', `${py * 100}%`);
        liveCard.style.setProperty('--motion-rx', `${(py - .5) * -2}deg`);
        liveCard.style.setProperty('--motion-ry', `${(px - .5) * 2}deg`);
      });
    };
    const reduce = () => { if (preference.matches) { reset(); animations.forEach(animation => animation.cancel()); animations.clear(); } };
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerleave', reset);
    preference.addEventListener('change', reduce);
    return () => {
      mutations.disconnect(); observer?.disconnect(); cancelAnimationFrame(frame); reset();
      animations.forEach(animation => animation.cancel());
      marked.forEach(element => element.classList.remove('hcm-motion-card', 'hcm-motion-live'));
      root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', reset);
      preference.removeEventListener('change', reduce);
    };
  }, [section]);
  return null;
};
