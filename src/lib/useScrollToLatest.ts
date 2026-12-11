"use client";

import { type RefObject, useEffect } from "react";

const SCROLL_CONTAINER = ".react-activity-calendar__scroll-container";

/**
 * On narrow screens the activity calendar scrolls sideways and starts at the
 * oldest week. Jump it to the newest week whenever it (re)renders.
 */
export function useScrollToLatest(
  wrapperRef: RefObject<HTMLElement | null>,
  trigger: unknown
) {
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // The calendar is loaded lazily, so it may appear after this effect runs.
    // Stop watching after the first jump so a visitor's own scrolling sticks.
    const observer = new MutationObserver(() => {
      if (scroll()) observer.disconnect();
    });

    const scroll = () => {
      const container = wrapper.querySelector<HTMLElement>(SCROLL_CONTAINER);
      if (!container) return false;
      container.scrollLeft = container.scrollWidth;
      return true;
    };

    if (!scroll()) {
      observer.observe(wrapper, { childList: true, subtree: true });
    }

    return () => observer.disconnect();
  }, [wrapperRef, trigger]);
}
