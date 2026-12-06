import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `.in` to every `.rv` element when it scrolls into view. Re-scans on route change. */
export function useRevealOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.dataset.w) e.target.style.width = e.target.dataset.w + '%';
        io.unobserve(e.target);
      }),
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    const scan = () => document.querySelectorAll('.rv:not(.in),[data-w]').forEach((el) => io.observe(el));
    const t = setTimeout(scan, 30);
    const t2 = setTimeout(scan, 400);
    return () => { clearTimeout(t); clearTimeout(t2); io.disconnect(); };
  }, [pathname]);
}

export function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const spy = () => {
      let cur = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 220) cur = id;
      });
      setActive(cur);
    };
    addEventListener('scroll', spy, { passive: true });
    spy();
    return () => removeEventListener('scroll', spy);
  }, [ids.join('|')]); // eslint-disable-line
  return active;
}

export function Counter({ end, suffix = '' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion()) { setVal(end); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1600, 1);
        setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [end]);
  return <b ref={ref}>{val}{suffix}</b>;
}
