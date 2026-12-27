"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import styles from "./site-header.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/#works", current: true },
  { label: "About" },
  { label: "Contact" },
];

function SiteNavigation({ mobile, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  return (
    <nav aria-label="Main navigation" className={mobile ? styles.mobileNavigation : styles.desktopNavigation}>
      <ul>
        {navigation.map(({ label, href, current }) => (
          <li key={label}>
            {href ? (
              <a href={href} aria-current={current ? "page" : undefined} onClick={onNavigate}>
                {label}
              </a>
            ) : (
              <span aria-disabled="true">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) menu.current?.close();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <header className={overlay ? `${styles.header} ${styles.overlay}` : styles.header}>
      <SiteNavigation />

      <button
        type="button"
        className={`${styles.iconButton} ${styles.menuButton}`}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="site-menu"
        onClick={() => menu.current?.showModal()}
      >
        <Image src="/icons/hamburger.svg" alt="" width={30} height={17} />
      </button>

      <dialog id="site-menu" ref={menu} className={styles.menu} aria-label="Site menu">
        <button type="button" className={`${styles.iconButton} ${styles.closeButton}`} aria-label="Close menu" onClick={closeMenu}>
          <Image src="/icons/exit.svg" alt="" width={24} height={22} />
        </button>

        <SiteNavigation mobile onNavigate={closeMenu} />
        <p className={styles.credit}>Shahab Zehtabchi | 2027</p>
      </dialog>
    </header>
  );
}
