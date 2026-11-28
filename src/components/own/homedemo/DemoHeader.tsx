"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Menu, ShieldCheck, Star, X } from "lucide-react";
import styles from "./header.module.css";
import GoogleG from "./GoogleG";
import WhatsAppIcon from "./WhatsAppIcon";
import { FOUNDED_YEAR, GOOGLE_REVIEWS_URL, LICENCE_SHORT, RATING, REVIEW_COUNT, WA_LABEL, waLink } from "./contact";

const HOME = "/homedemo"; // becomes "/" when this page replaces the homepage

const links = [
  { label: "Home", href: HOME },
  { label: "Current Jobs", href: "/current-demands" },
  { label: "Job Seekers", href: "/job-seekers" },
  { label: "Services", href: "/services" },
  { label: "For Employers", href: "/employers" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contactus" },
];

/**
 * Two-row header (desktop): logo + trust badges, then a navy menu bar that
 * stays at the top while scrolling. On phones it collapses to one white bar.
 *
 * CSS `position: sticky` can't be used: global.css sets overflow-x:hidden on
 * html/body, which disables sticky. Instead a 1px sentinel above the bar
 * tells us when the bar has scrolled away, and we pin it with position:fixed
 * (a spacer of the same height stops the page from jumping).
 *
 * `years` comes from the server so server and browser render the same number.
 */
export default function DemoHeader({ years }: { years: number }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // The layout's "Skip to main content" link points at a wrapper that sits
  // above this header; point it at the demo's <main> while this page is open.
  useEffect(() => {
    const skip = document.querySelector<HTMLAnchorElement>("a.skip-to-content");
    if (!skip) return;
    const previous = skip.getAttribute("href");
    skip.setAttribute("href", "#demo-main");
    return () => {
      if (previous) skip.setAttribute("href", previous);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className={styles.top}>
        <div className={styles.topInner}>
          <Link href={HOME} className={styles.brand}>
            <Image src="/image.png" alt="" width={73} height={66} sizes="73px" priority className={styles.logo} />
            <span>
              <span className={styles.brandName}>
                Shiva Travel &amp;
                <br />
                Manpower Consultants
              </span>
              <span className={styles.brandTag}>Overseas recruitment · Nakodar, Punjab</span>
            </span>
          </Link>

          <ul className={styles.badges} aria-label="Why you can trust us">
            <li className={styles.badge}>
              <span className={styles.badgeIcon}>
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.badgeTop}>Govt. licensed</span>
                <span className={styles.badgeSub}>MEA · {LICENCE_SHORT}</span>
              </span>
            </li>
            <li className={styles.badge}>
              <span className={styles.badgeIcon}>
                <Award size={20} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.badgeTop}>Since {FOUNDED_YEAR}</span>
                <span className={styles.badgeSub}>{years} years in Nakodar</span>
              </span>
            </li>
            <li className={styles.badge}>
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={styles.badgeLink}>
                <span className={styles.badgeIcon}>
                  <GoogleG size={20} />
                </span>
                <span>
                  <span className={styles.badgeTop}>
                    {RATING} <Star size={14} className={styles.star} aria-hidden="true" /> on Google
                  </span>
                  <span className={styles.badgeSub}>{REVIEW_COUNT} reviews</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </header>

      <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
      {pinned && <div className={styles.barSpacer} aria-hidden="true" />}
      <nav className={`${styles.bar} ${pinned ? styles.pinned : ""}`} aria-label="Main">
        <div className={styles.barInner}>
          <Link href={HOME} className={styles.miniBrand}>
            <Image src="/image.png" alt="" width={46} height={42} sizes="46px" />
            <span>
              Shiva Travel &amp;
              <br />
              Manpower Consultants
            </span>
          </Link>

          <ul className={styles.menu}>
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} aria-current={l.href === HOME ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.barActions}>
            {/* Desktop only: phones already have the hero button and the floating chat bubble */}
            <a className={styles.wa} href={waLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              {WA_LABEL}
            </a>
            <button
              type="button"
              className={styles.burger}
              aria-expanded={open}
              aria-controls="demo-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div id="demo-menu" className={styles.panel} hidden={!open}>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  aria-current={l.href === HOME ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
