// Site motion. Every effect here is tied to a specific element or user action —
// no blanket fade-ups. Everything is skipped when the visitor prefers reduced motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

function showAll() {
  root.classList.add('motion-off');
}

if (reduce) {
  showAll();
} else {
  gsap.registerPlugin(ScrollTrigger);

  // ---- Smooth scroll (Lenis) synced with GSAP ----
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // In-page anchors go through Lenis too
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -90 }); }
    });
  });

  // ---- Header: tucks away on scroll down, returns on scroll up ----
  const header = document.getElementById('site-header');
  if (header) {
    let last = 0;
    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      const down = scroll > last && scroll > 160;
      header.style.transform = down ? 'translateY(-100%)' : 'translateY(0)';
      header.classList.toggle('is-scrolled', scroll > 10);
      last = scroll;
    });
  }

  // ---- Hero: headline lines rise out of their masks, then the rest settles in ----
  const heroLines = gsap.utils.toArray<HTMLElement>('[data-hero-line] > span');
  if (heroLines.length) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo(heroLines, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.3, stagger: 0.12 })
      .fromTo('[data-hero-fade]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, '-=0.9')
      .fromTo('[data-signs] > *', { yPercent: 100, y: 0 }, { yPercent: 0, y: 0, duration: 1, stagger: 0.08 }, '-=0.8');
  }

  // ---- Hero photo: slow zoom-out on load, parallax drift on scroll ----
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { scale: 1.18 }, { scale: 1.05, duration: 2.4, ease: 'expo.out' });
    gsap.to(img, {
      yPercent: 14, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  // ---- Section headings: lines rise from a mask as they reach the viewport ----
  document.querySelectorAll<HTMLElement>('[data-mask-heading]').forEach((h) => {
    const spans = h.querySelectorAll('.line-mask > span');
    gsap.fromTo(spans, { yPercent: 105 }, {
      yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: h, start: 'top 85%' },
    });
  });

  // ---- Photos: a vertical wipe, like a blind opening ----
  document.querySelectorAll<HTMLElement>('[data-wipe]').forEach((el) => {
    const img = el.querySelector('img');
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut',
      scrollTrigger: { trigger: el, start: 'top 80%' },
    });
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  });

  // ---- Numbers count up once ----
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 2, ease: 'power3.out',
      onUpdate: () => { el.textContent = Math.round(obj.v).toString(); },
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  // ---- Telemedicine steps light up as you scroll through them ----
  document.querySelectorAll<HTMLElement>('[data-step]').forEach((step) => {
    ScrollTrigger.create({
      trigger: step, start: 'top 60%', end: 'bottom 40%',
      toggleClass: { targets: step, className: 'is-active' },
    });
  });

  // ---- Line rules draw across ----
  document.querySelectorAll<HTMLElement>('[data-rule]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, {
      scaleX: 1, transformOrigin: 'left center', duration: 1.2, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });
}

// ---- Services directory: photo follows the cursor (pointer devices only) ----
const dir = document.querySelector<HTMLElement>('[data-directory]');
const preview = document.querySelector<HTMLElement>('[data-preview]');
if (dir && preview && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const img = preview.querySelector('img')!;
  const xTo = gsap.quickTo(preview, 'x', { duration: reduce ? 0 : 0.6, ease: 'power3' });
  const yTo = gsap.quickTo(preview, 'y', { duration: reduce ? 0 : 0.6, ease: 'power3' });
  dir.addEventListener('pointermove', (e) => { xTo(e.clientX + 28); yTo(e.clientY - 120); });
  dir.querySelectorAll<HTMLElement>('[data-img]').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      if (img.getAttribute('src') !== row.dataset.img) img.setAttribute('src', row.dataset.img!);
      gsap.to(preview, { autoAlpha: 1, scale: 1, rotate: -2, duration: reduce ? 0 : 0.4, ease: 'power3.out' });
    });
  });
  dir.addEventListener('pointerleave', () => gsap.to(preview, { autoAlpha: 0, scale: 0.85, rotate: 0, duration: reduce ? 0 : 0.3 }));
}
