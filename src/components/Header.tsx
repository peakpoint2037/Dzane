"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SiteSearch from "./SiteSearch";
import { christmasDiscount } from "@/data/saleSkus";
import { navLinks } from "@/data/nav";
import {
  LeafIcon,
  ScissorsIcon,
  HeartIcon,
  TruckIcon,
  MenuIcon,
  CloseIcon,
} from "./icons";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  // The menu and the search sheet both fill the screen below the header, so
  // only one may be open at a time — otherwise you get two panels stacked
  // and two close buttons in the header with no clue which does what.
  const openMenu = (next: boolean) => {
    setMenuOpen(next);
    if (next) setSearchOpen(false);
  };
  const openSearch = (next: boolean) => {
    setSearchOpen(next);
    if (next) {
      setMenuOpen(false);
      setSearchQuery("");
    }
  };

  // Measure the header's own height so the full-screen mobile menu can start
  // right below it instead of a hardcoded pixel value (the header's height
  // changes with the announcement bar and transparent/solid states).
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => setHeaderHeight(header.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // Prevent the page behind the full-screen mobile menu or search sheet from
  // scrolling underneath them.
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [menuOpen, searchOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky inset-x-0 top-0 z-50 text-ink transition-colors ${
        menuOpen ? "bg-lavender" : searchOpen ? "bg-lavender sm:bg-cream" : isHome ? "bg-[#fbf2e3]" : "bg-cream"
      }`}
    >
      {/* Announcement bar */}
      {isHome ? (
        <Link href="/shop/sale" className="block bg-[#501023] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#fff5df] hover:bg-[#711a32]">
          <span aria-hidden="true">&#10022; </span> Christmas Sweet Deals &middot; {christmasDiscount}% off in-stock styles <span aria-hidden="true">&rarr;</span>
        </Link>
      ) : (
        <div className="hidden bg-olive text-cream/90 md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] tracking-wide">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <LeafIcon className="h-3.5 w-3.5" />
                PREMIUM QUALITY FABRICS
              </span>
              <span className="flex items-center gap-1.5">
                <ScissorsIcon className="h-3.5 w-3.5" />
                CUSTOM TAILORING
              </span>
              <span className="flex items-center gap-1.5">
                <HeartIcon className="h-3.5 w-3.5" />
                MADE WITH LOVE
              </span>
            </div>
            <span className="flex items-center gap-1.5 text-cream">
              Free Shipping on Orders Above ₹999
              <TruckIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      )}

      {/* Nav (mobile menu toggle + category links + cart) */}
      <nav className="border-b border-ink/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 sm:py-3">
          <div className="-ml-2 flex items-center gap-2">
            <Link
              href="/"
              aria-label="DZANE home"
              onClick={() => {
                openMenu(false);
                openSearch(false);
              }}
              className={`inline-flex shrink-0 items-center rounded-sm px-1 font-serif text-xl tracking-[0.16em] hover:text-[#b44051] sm:text-2xl ${isHome ? "flex-col gap-0.5 py-1 leading-none" : "gap-2 py-2"}`}
            >
              <span aria-hidden="true" className="block size-8 overflow-hidden">
                <Image
                  src="/images/dzane-brand-black.svg"
                  alt=""
                  width={32}
                  height={40}
                  unoptimized
                  className="max-w-none"
                />
              </span>
              <span>DZANE</span>
            </Link>
            <button
              type="button"
              onClick={() => openMenu(!menuOpen)}
              className="flex size-11 items-center justify-center lg:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>

          <ul
            className="hidden flex-1 items-center justify-center gap-x-4 px-3 text-center text-xs font-medium tracking-wide lg:flex xl:gap-x-7"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="uppercase transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="-mr-2">
            <SiteSearch
              open={searchOpen}
              onOpenChange={openSearch}
              query={searchQuery}
              onQueryChange={setSearchQuery}
              headerHeight={headerHeight}
            />
          </div>
        </div>
      </nav>

      {isHome && (
        <p className="overflow-hidden border-b border-[#e4cab0] bg-[#fcf0df] px-3 py-1.5 text-center text-[11px] font-semibold tracking-wide text-[#65182e]">
          <span className="dzane-brand-title inline-block whitespace-nowrap">
            Stitching Studio <span aria-hidden="true" className="px-1">&#10022;</span> Premium Ladies Wear
          </span>
        </p>
      )}

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-ink/10 bg-lavender lg:hidden"
          style={{ top: headerHeight }}
        >
          <ul className="flex flex-col gap-1 px-6 py-4 text-sm font-medium text-ink">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => openMenu(false)}
                  className="block py-3 uppercase tracking-wide transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
