"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP_CHOICES, waLink } from "@/lib/whatsapp";
import styles from "./WhatsAppWidget.module.css";

const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z";

function WhatsAppGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={WA_PATH} />
    </svg>
  );
}

/**
 * Floating WhatsApp button with a small popup of fixed choices (Gulf jobs /
 * Europe jobs / Other question). Each choice opens WhatsApp with one of the
 * pre-filled texts in src/lib/whatsapp.ts, which start the Sandesh chatbot.
 *
 * No third-party script. It renders only after the browser is idle, so it
 * never competes with the page's own loading, and it is never shown on /admin.
 */
export default function WhatsAppWidget() {
  const pathname = usePathname() || "";
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  // Close when the visitor moves to another page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While open: Escape or a tap outside closes it; focus goes to the first choice.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    rootRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  if (!ready || pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return (
    <div ref={rootRef} className={styles.root}>
      {open && (
        <div id="wa-widget-panel" className={styles.panel} role="dialog" aria-labelledby="wa-widget-title">
          <div className={styles.head}>
            {/* eslint-disable-next-line @next/next/no-img-element -- 11 KB logo, loaded only when the popup opens */}
            <img className={styles.logo} src="/logo.jpg" alt="" width={44} height={44} />
            <div>
              <p id="wa-widget-title" className={styles.name}>
                Shiva Travel &amp; Manpower Consultants
              </p>
              <p className={styles.sub}>Chat with us on WhatsApp</p>
            </div>
          </div>
          <div className={styles.body}>
            <p className={styles.greet}>Hi! What are you looking for? Pick one to start the chat.</p>
            <ul className={styles.opts}>
              {WHATSAPP_CHOICES.map((c) => (
                <li key={c.topic}>
                  <a
                    className={styles.opt}
                    href={waLink(c.topic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <span className={styles.optIcon}>
                      <WhatsAppGlyph size={16} />
                    </span>
                    <span className={styles.optText}>
                      <span className={styles.optLabel}>{c.label}</span>
                      <span className={styles.optHint}>{c.hint}</span>
                    </span>
                    <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.note}>Opens WhatsApp &middot; +91 98153 58832</p>
          </div>
        </div>
      )}
      <button
        ref={fabRef}
        type="button"
        className={styles.fab}
        aria-label={open ? "Close WhatsApp chat options" : "Chat with us on WhatsApp"}
        aria-expanded={open}
        aria-controls="wa-widget-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <WhatsAppGlyph size={30} />
        )}
      </button>
    </div>
  );
}
