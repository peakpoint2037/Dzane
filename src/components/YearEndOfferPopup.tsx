"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CloseIcon } from "./icons";

const seenKey = "dzane-year-end-extra-offer";

export default function YearEndOfferPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;

      try {
        if (sessionStorage.getItem(seenKey)) return;
        sessionStorage.setItem(seenKey, "1");
      } catch {
        // The offer can still be shown when browser storage is unavailable.
      }

      dialog.showModal();
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="year-end-offer-title"
      aria-describedby="year-end-offer-details"
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-3xl border border-[#ead5c2] bg-[#fff8ec] px-6 pb-7 pt-10 text-center text-ink shadow-2xl backdrop:bg-black/45 sm:px-9"
    >
      <form method="dialog">
        <button
          type="submit"
          aria-label="Close offer"
          className="absolute right-2 top-2 grid size-11 place-items-center rounded-full text-ink hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-[var(--cherry)]"
        >
          <CloseIcon className="size-5" />
        </button>
      </form>
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--cherry)]">Christmas &amp; Year-End Offer</p>
      <h2 id="year-end-offer-title" className="mt-2 font-serif text-4xl leading-tight text-[var(--cherry)] sm:text-5xl">
        Extra 10% off
      </h2>
      <p id="year-end-offer-details" className="mx-auto mt-3 max-w-xs text-sm leading-relaxed">
        Get an extra 10% off orders over <strong>₹2,999</strong>, on top of current offers.
      </p>
      <Link
        href="/shop/sale"
        onClick={() => dialogRef.current?.close()}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--cherry)] px-5 text-sm font-semibold text-white hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--cherry)] focus-visible:ring-offset-2"
      >
        Shop the Sale <span aria-hidden="true" className="ml-2">&rarr;</span>
      </Link>
    </dialog>
  );
}
