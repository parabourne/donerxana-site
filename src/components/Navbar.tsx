"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Ana səhifə" },
  { id: "menu", label: "Menyu" },
  { id: "contact", label: "Əlaqə" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition ${
        scrolled ? "bg-white shadow" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <button onClick={() => scrollTo("home")} className="font-extrabold text-lg">
          <span>Dönər</span>
          <span className="text-orange-600">Xana</span>
        </button>

        <nav className="hidden md:flex gap-6">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-sm font-medium hover:text-orange-600"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? "Bağla" : "Menyu"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t p-3 flex flex-col gap-2">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-left"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
