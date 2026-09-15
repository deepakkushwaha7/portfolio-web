"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="studio-nav">
      <div className="wrap nav-inner">
        <Link
          href="/"
          className="studio-logo"
          aria-label="Deepak Kushwaha home"
          onClick={() => setOpen(false)}
        >
          d<span>k</span>
          <i />{" "}
          <span className="logo-name">
            DEEPAK
            <br />
            KUSHWAHA
          </span>
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a href="/Deepak_Kushwaha_Resume_2026.docx" download>
            Resume <ArrowUpRight size={13} />
          </a>
        </nav>
        <Link href="/hire" className="nav-contact">
          Let’s talk <ArrowUpRight size={16} />
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {[
            ...links,
            { href: "/hire", label: "Let’s talk" },
            { href: "/mock-interview", label: "Mock interview" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={18} />
            </Link>
          ))}
          <a
            href="/Deepak_Kushwaha_Resume_2026.docx"
            download
            onClick={() => setOpen(false)}
          >
            Download resume <ArrowUpRight size={18} />
          </a>
        </nav>
      )}
    </header>
  );
}
