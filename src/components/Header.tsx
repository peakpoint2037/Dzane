"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SiteSearch from "./SiteSearch";
import { isChristmasSaleActive, saleName } from "@/data/saleSkus";
import { navLinks } from "@/data/nav";
import {
  LeafIcon,
  ScissorsIcon,
  HeartIcon,
  TruckIcon,
  UserIcon,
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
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
    const measure = () => {
      const height = header.offsetHeight;
      setHeaderHeight(height);
      if (isHome) document.documentElement.style.setProperty("--home-header-height", `${height}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => {
      observer.disconnect();
      if (isHome) document.documentElement.style.removeProperty("--home-header-height");
    };
  }, [isHome]);

  // Prevent the page behind the full-screen mobile menu or search sheet from
  // scrolling underneath them.
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const { overflow } = document.body.style;
    const mobilePanel = window.matchMedia(menuOpen ? "(width < 64rem)" : "(width < 40rem)");
    const syncScroll = () => {
      document.body.style.overflow = mobilePanel.matches ? "hidden" : overflow;
    };
    syncScroll();
    mobilePanel.addEventListener("change", syncScroll);
    return () => {
      mobilePanel.removeEventListener("change", syncScroll);
      document.body.style.overflow = overflow;
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky inset-x-0 top-0 z-50 text-ink transition-colors ${
        menuOpen ? "bg-white" : searchOpen ? "bg-lavender sm:bg-cream" : "bg-cream"
      }`}
    >
      {/* Announcement bar */}
      {isHome && isChristmasSaleActive ? (
        <Link href="/shop/sale" className="storefront-red-band block px-4 py-2 text-center text-xs font-medium tracking-wide text-white hover:underline">
          <span aria-hidden="true">&#10022; </span> Shop the {saleName} <span aria-hidden="true">&rarr;</span>
        </Link>
      ) : (
        <div className="storefront-red-band hidden text-white md:block">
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

      {/* Primary navigation and storefront controls */}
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
              className={`inline-flex shrink-0 items-center rounded-sm px-1 font-serif text-xl tracking-[0.16em] hover:text-[var(--cherry)] sm:text-2xl ${isHome ? "min-h-11 min-w-11 justify-center" : "gap-2 py-2"}`}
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
              {!isHome && <span>DZANE</span>}
            </Link>
          </div>

          <ul
            className="hidden flex-1 items-center justify-center gap-x-4 px-3 text-center text-xs font-medium tracking-wide lg:flex xl:gap-x-7"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="uppercase transition-colors hover:text-gold aria-[current=page]:text-[var(--cherry)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="-mr-2 flex shrink-0 items-center gap-0.5">
            <SiteSearch
              open={searchOpen}
              onOpenChange={openSearch}
              query={searchQuery}
              onQueryChange={setSearchQuery}
              headerHeight={headerHeight}
            />
            <Link
              href="/account"
              aria-label="Account"
              onClick={() => {
                openMenu(false);
                openSearch(false);
              }}
              className="grid size-11 place-items-center rounded-full hover:bg-ink/5 hover:text-[var(--cherry)]"
            >
              <UserIcon className="size-5" />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => openMenu(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "header-more-nav" : undefined}
              className="grid size-11 place-items-center rounded-full hover:bg-ink/5 hover:text-[var(--cherry)]"
            >
              {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isHome && (
        <div className="overflow-hidden border-b border-ink/10 bg-cream px-4 pb-3 pt-2 text-center text-[var(--cherry)] sm:pb-4 sm:pt-3">
          <Link href="/" aria-label="DZANE home" className="inline-block rounded-sm pl-[0.21em] font-serif text-[clamp(1.25rem,5vw,2.125rem)] text-black font-medium leading-none tracking-[0.21em]">
            DZANE
          </Link>
          <p className="mt-1.5 text-[10px] font-semibold tracking-wide sm:mt-2 sm:text-xs">
            <span className="dzane-brand-title inline-block">
              Stitching Studio <span aria-hidden="true" className="px-1">&#10022;</span> Premium Ladies Wear
            </span>
          </p>
        </div>
      )}

      {/* More navigation */}
      {menuOpen && (
        <nav
          id="header-more-nav"
          aria-label="More navigation"
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-ink/10 bg-white lg:inset-x-auto lg:right-6 lg:bottom-auto lg:max-h-[70dvh] lg:w-72 lg:rounded-b-lg lg:border lg:bg-cream lg:shadow-xl"
          style={{ top: headerHeight }}
        >
          <ul className="flex flex-col gap-1 px-6 py-4 text-sm font-medium text-ink">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => openMenu(false)}
                  className="block py-3 uppercase tracking-wide transition-colors hover:text-gold aria-[current=page]:text-[var(--cherry)]"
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
