"use client";

import { useEffect, useState } from "react";
import { whatsappContacts } from "@/data/contacts";
import { WhatsAppIcon } from "./icons";

export default function TailoringWhatsApp({ concierge = false }: { concierge?: boolean }) {
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    if (!copyStatus) return;
    const timer = window.setTimeout(() => setCopyStatus(""), 2500);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);
  const contact = whatsappContacts.find(({ role }) => role === "Stitching & Tailoring");
  if (!contact) return null;

  const displayNumber = "+" + contact.phone.replace(/^(91)(\d{5})(\d{5})$/, "$1 $2 $3");

  const href = `https://wa.me/${contact.phone}?text=${encodeURIComponent(contact.message)}`;
  const phone = "+" + contact.phone;

  if (concierge) {
    return (
      <div>
        <div className="flex min-h-12 w-full items-stretch rounded-xl border border-[#C5D9CE] bg-[#EBF2EE] text-[#1F4A37] sm:w-auto">
          <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center gap-2 rounded-l-xl px-3 py-1.5 transition-colors hover:bg-[#DCEAE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F4A37]">
            <span aria-hidden="true"><WhatsAppIcon className="size-5" /></span>
            <span className="grid gap-0.5 leading-tight">
              <span className="text-[11px] font-semibold">Chat with Our Tailors</span>
              <span className="whitespace-nowrap text-xs font-bold tabular-nums">{displayNumber}</span>
            </span>
          </a>
          <button
            type="button"
            aria-label="Copy tailoring WhatsApp number"
            className="grid min-w-11 shrink-0 place-items-center rounded-r-xl border-l border-[#C5D9CE] px-2 text-[10px] font-bold transition-colors hover:bg-[#DCEAE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F4A37]"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(phone);
                setCopyStatus("Copied!");
              } catch {
                setCopyStatus("Couldn’t copy. Use " + displayNumber + ".");
              }
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-4 lg:hidden">
              <rect x="8" y="8" width="11" height="12" rx="2" />
              <path d="M15 5H6a2 2 0 0 0-2 2v9" />
            </svg>
            <span aria-hidden="true" className="hidden lg:inline">{copyStatus === "Copied!" ? "Copied!" : "Copy"}</span>
          </button>
        </div>
        <p role="status" className={copyStatus ? "mt-1 text-right text-[11px] text-[#1F4A37]" : "sr-only"}>{copyStatus}</p>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#174936] px-4 py-2.5 text-left text-white transition-colors hover:bg-[#256249] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174936] sm:w-auto sm:px-6"
    >
      <span aria-hidden="true"><WhatsAppIcon className="size-5" /></span>
      <span className="flex flex-col">
        <span className="text-xs font-medium">Chat with Our Tailors</span>
        <span className="text-base font-semibold leading-tight tabular-nums">{displayNumber}</span>
      </span>
    </a>
  );
}
