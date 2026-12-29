"use client";
import { useState } from "react";

export default function Nav({ items }: { items: { id: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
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
