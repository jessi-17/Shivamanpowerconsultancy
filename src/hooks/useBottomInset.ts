"use client";

import { useEffect, type RefObject } from "react";

/**
 * Tells other floating elements how much of the bottom of the screen a fixed
 * bar or banner covers, so they can move up out of its way (the WhatsApp
 * button reads these). Sets the CSS variable `--inset-<name>` on <html> to the
 * element's height plus `gap` (its distance from the bottom edge) while
 * `active`, and clears it when hidden or unmounted. An element hidden with
 * display:none counts as 0.
 */
export function useBottomInset(
  name: string,
  ref: RefObject<HTMLElement | null>,
  { gap = 0, active = true }: { gap?: number; active?: boolean } = {}
) {
  useEffect(() => {
    const root = document.documentElement;
    const prop = `--inset-${name}`;
    const el = ref.current;
    if (!active || !el) {
      root.style.removeProperty(prop);
      return;
    }

    const update = () => {
      const h = el.offsetHeight;
      root.style.setProperty(prop, `${h > 0 ? h + gap : 0}px`);
    };
    update();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(el);
    return () => {
      ro?.disconnect();
      root.style.removeProperty(prop);
    };
  }, [name, ref, gap, active]);
}
