"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function FantasyNavbar({ items }: { items: { id: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY > 40;
      setScrolled(y);
      document.body.classList.toggle("scrolled", y);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`fantasy-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <Link href="/" className="nav-brand" aria-label="Sion Seoryu Home">
        <img src="/images/logo.webp" alt="Sion Seoryu" className="nav-logo" />
      </Link>

      <nav id="fantasy-menu" className={`nav-links ${open ? "open" : ""}`} aria-label="Primary Navigation">
        <a href="/#top" onClick={() => setOpen(false)}>Home</a>
        {items.map((item) => (
          <a key={item.id} href={`/#${item.id}`} onClick={() => setOpen(false)}>
            {item.title}
          </a>
        ))}
        <a href="/#character" onClick={() => setOpen(false)}>Character</a>
        <Link href="/admin" className="nav-admin-link" onClick={() => setOpen(false)}>
          Admin
        </Link>
      </nav>

      <div className="nav-actions">
        <a className="nav-cta" href="/#support">
          Support <span aria-hidden="true">♡</span>
        </a>
        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-controls="fantasy-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
