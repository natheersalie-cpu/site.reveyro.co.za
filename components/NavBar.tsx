"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useModal } from "./ModalContext";
const links = [
  ["/", "Home"],
  ["/#how-it-works", "How it works"],
  ["/about", "About"],
  ["/contact", "Contact"],
];
export function NavBar() {
  const [menu, setMenu] = useState(false);
  const { open } = useModal();
  const path = usePathname();
  const nav = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    function close(e: Event) {
      if (!nav.current?.contains(e.target as Node)) setMenu(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [menu]);
  return (
    <nav
      aria-label="Main"
      ref={nav}
      className="site-top"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          setMenu(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="site-header">
        <Link href="/" className="site-brand" onClick={() => setMenu(false)}>
          <Image src="/reveyro-mark.svg" alt="" width={42} height={42} priority />
          Reveyro
        </Link>
        <div className="site-links">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </div>
        <div className="site-access">
          <a className="signin" href="https://reveyro.co.za/">
            Sign in
          </a>
          <button
            className="site-pill bright"
            onClick={() => {
              setMenu(false);
              open();
            }}
          >
            Request access ↗
          </button>
          <button
            className="menu-btn"
            ref={trigger}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "×" : "☰"}
          </button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!menu}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setMenu(false)}>
            {label}
          </Link>
        ))}
        <a href="https://reveyro.co.za/">Sign in ↗</a>
      </div>
    </nav>
  );
}
