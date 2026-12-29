"use client";
import { useEffect, useState } from "react";

export default function Nav({ items }: { items: { id: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="menu" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <a href="/#top">Home</a>
        {items.map((i) => <a key={i.id} href={`/#${i.id}`}>{i.title}</a>)}
        <a href="/#character">Character</a>
      </nav>
    </>
  );
}
