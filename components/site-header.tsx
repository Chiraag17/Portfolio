"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contact, portfolioSections } from "@/lib/content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header page-gutter">
      <Link className="brand" href="#top" aria-label="Chiraag Mutupuri, home" onClick={closeMenu}>
        CM<span>.</span>
      </Link>
      <button
        ref={toggleRef}
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      <nav id="site-navigation" className={menuOpen ? "site-navigation is-open" : "site-navigation"} aria-label="Main navigation">
        <ul>
          {portfolioSections.map(({ label, id }) => (
            <li key={id}>
              <Link href={`#${id}`} onClick={closeMenu}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className="header-contact-status">{contact.status}</span>
    </header>
  );
}
