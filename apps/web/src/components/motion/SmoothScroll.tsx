"use client";

import { useEffect } from "react";

/**
 * Inertial wheel scrolling, in the manner of Lenis: wheel input moves a
 * target, and the page eases towards it every frame, so scrolling glides
 * and settles instead of stepping. The page still scrolls natively
 * (window.scrollY is real), so sticky sections, anchors, scroll-linked
 * motion, find-in-page and the scrollbar all keep working.
 *
 * Left alone, by design:
 * - touch and pen (they already have native momentum)
 * - pinch-zoom (ctrl + wheel) and horizontal wheel
 * - anything inside an element that scrolls itself, or marked `data-native-scroll`
 * - while scrolling is locked (menu or lightbox open)
 * - visitors who prefer reduced motion
 */
export function SmoothScroll({ ease = 0.1 }: { ease?: number }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let animating = false;

    const max = () => document.documentElement.scrollHeight - window.innerHeight;

    const scrollsItself = (el: EventTarget | null, dy: number) => {
      for (let n = el as HTMLElement | null; n && n !== document.body; n = n.parentElement) {
        if (n.dataset?.nativeScroll !== undefined) return true;
        const style = getComputedStyle(n);
        if (/(auto|scroll)/.test(style.overflowY) && n.scrollHeight > n.clientHeight) {
          const atTop = n.scrollTop <= 0;
          const atBottom = n.scrollTop + n.clientHeight >= n.scrollHeight - 1;
          if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return true;
        }
      }
      return false;
    };

    const tick = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo(0, current);
      if (current !== target) raf = requestAnimationFrame(tick);
      else animating = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.body.style.overflow === "hidden") return;
      if (scrollsItself(e.target, e.deltaY)) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!animating) target = current = window.scrollY;
      target = Math.max(0, Math.min(max(), target + e.deltaY * unit));
      if (!animating) {
        animating = true;
        raf = requestAnimationFrame(tick);
      }
    };

    // Same-page anchor links glide to their target too.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href^='#']");
      const id = a?.getAttribute("href")?.slice(1);
      const el = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (!el) return;
      e.preventDefault();
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (!animating) current = window.scrollY;
      target = Math.max(0, Math.min(max(), el.getBoundingClientRect().top + window.scrollY - offset));
      history.pushState(null, "", `#${id}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      el.focus({ preventScroll: true });
      if (!animating) {
        animating = true;
        raf = requestAnimationFrame(tick);
      }
    };

    // Keyboard, scrollbar drags, other jumps: follow them, don't fight them.
    const onScroll = () => {
      if (!animating) target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ease]);

  return null;
}
