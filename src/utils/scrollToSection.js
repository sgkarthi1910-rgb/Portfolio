import { useState, useEffect } from 'react';

/**
 * Smoothly scrolls the window to a section by ID, accounting for the fixed top navbar.
 * Updates the URL hash without triggering an abrupt native jump.
 */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const headerOffset = 64;
  const targetTop = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset
  );

  window.scrollTo({ top: targetTop, behavior: 'smooth' });

  const nextHash = `#${id}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, '', nextHash);
  }
}

/**
 * Tracks the currently active section deterministically using scroll position
 * rather than IntersectionObserver, avoiding stuck states on tall sections.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'hero');

  useEffect(() => {
    let rafId = null;

    const updateActive = () => {
      rafId = null;
      const triggerY = Math.min(window.innerHeight * 0.35, 240);
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (nearBottom) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) {
          setActiveId((prev) => (prev === lastId ? prev : lastId));
        }
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        } else {
          break;
        }
      }

      if (current) {
        setActiveId((prev) => (prev === current ? prev : current));
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return [activeId, setActiveId];
}
