"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ArrowRight, Check, Clock3, Copy, HeartHandshake, Ruler, Scissors, Sparkles } from "lucide-react";
import { whatsappContacts } from "@/data/contacts";
import { WhatsAppIcon } from "./icons";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: "600", display: "swap" });
const ui = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

const garments = [
  { title: "Designer Blouses", turnaround: "3–5 days" },
  { title: "Custom Kurtas & Sets", turnaround: "5–7 days" },
  { title: "Bridal & Lehengas", turnaround: "10–15 days" },
  { title: "Saree Fall & Pico", turnaround: "1–2 days" },
] as const;

const pillars = [
  { label: "Master Karigars", Icon: Scissors },
  { label: "Doorstep Measurement & Pickup", Icon: Ruler },
  { label: "Free Fit Alterations", Icon: HeartHandshake },
];

const tailoringPhone = whatsappContacts.find(({ role }) => role === "Stitching & Tailoring")?.phone ?? "919074434078";
const displayPhone = `+${tailoringPhone.replace(/^(91)(\d{5})(\d{5})$/, "$1 $2 $3")}`;
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B233D] focus-visible:ring-offset-2";

export default function CustomStitchingSection() {
  const [selectedGarment, setSelectedGarment] = useState<(typeof garments)[number]>(garments[0]);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(`+${tailoringPhone}`);
      setCopyFailed(false);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  const message = `Hi DZANE! I'd like to enquire about ${selectedGarment.title}. Could you confirm the current turnaround and help me arrange measurements and pickup?`;
  const whatsappHref = `https://wa.me/${tailoringPhone}?text=${encodeURIComponent(message)}`;

  return (
    <section aria-labelledby="home-tailoring-heading" className={`${ui.className} mb-5 bg-[#FAF6F0] px-4 pt-2 sm:mb-8 sm:px-7 sm:pt-6`}>
      <div className="relative isolate mx-auto max-w-6xl rounded-2xl border border-[#E8D4DA] bg-[#F6EBEE] p-5 shadow-[0_12px_30px_-26px_#8B233D70] lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:rounded-[28px] lg:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(ellipse_at_top_left,#fffaf6_0%,transparent_72%)]" />
        <svg aria-hidden="true" viewBox="0 0 120 22" className="pointer-events-none absolute right-5 top-3 hidden w-28 text-[#8B233D]/35 lg:block">
          <path d="M1 16c38-20 73 13 118-10" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
        <div className="min-w-0 lg:col-span-7">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-[#E8D4DA] bg-[#FAF6F0] text-[#8B233D] lg:hidden">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 19c-2.4-2-6-4.6-6-8a3.5 3.5 0 0 1 6.4-2c1.2-2 4.3-2.2 5.8 0" strokeDasharray="2 2" />
                <path d="M9 21 19 5c.9-1.4 2.4-.4 1.6 1L9 21Zm9-14 1-1.5" />
              </svg>
            </span>
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#8B233D] lg:hidden">BESPOKE STUDIO</p>
              <p className="hidden items-center gap-2 rounded-full border border-[#E8D4DA] bg-[#FAF6F0] px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#8B233D] lg:inline-flex">
                <Sparkles aria-hidden="true" size={13} /> BESPOKE ATELIER
              </p>
              <h2 id="home-tailoring-heading" className={`${display.className} mt-0.5 text-[1.65rem] font-semibold leading-[0.98] tracking-tight text-[#8B233D] lg:mt-3 lg:text-4xl`}>
                Custom Stitching, Made with Love
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/80 lg:hidden">Your fabric or ours, stitched to fit.</p>
              <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-ink/80 lg:block">
                Your fabric or ours, tailored to your exact measurements with complimentary doorstep pickup &amp; alteration support.
              </p>
            </div>
          </div>

          <div role="group" aria-label="Choose a garment" className="-mx-1 mt-3 flex gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mt-4 lg:flex-wrap">
            {garments.map((garment) => (
              <button
                key={garment.title}
                type="button"
                aria-pressed={selectedGarment === garment}
                onClick={() => setSelectedGarment(garment)}
                className={`${focus} min-h-10 shrink-0 rounded-full border px-3 text-[11px] font-semibold transition-all duration-200 lg:min-h-9 ${selectedGarment === garment ? "border-[#8B233D] bg-[#F1DAE1] text-[#721B31]" : "border-[#E8D4DA] bg-[#FAF6F0] text-ink hover:border-[#8B233D]/55"}`}
              >
                {garment.title}
              </button>
            ))}
          </div>
          <p role="status" className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#721B31] lg:sr-only">
            <Clock3 aria-hidden="true" size={13} /> {selectedGarment.title} · Typically {selectedGarment.turnaround}
          </p>

          <div className="mt-3 grid gap-2 sm:grid-cols-[auto_1fr] lg:mt-5">
            <Link href="/stitching-studio" className={`${focus} inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#8B233D] px-4 text-center text-xs font-bold text-white transition-all duration-200 hover:bg-[#721B31]`}>
              Explore the Stitching Studio <ArrowRight aria-hidden="true" size={15} />
            </Link>
            <div className="flex min-h-12 items-stretch justify-between gap-1 rounded-xl border border-[#C5D9CE] bg-[#EBF2EE] text-[#1F4A37]">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with our tailors on WhatsApp about ${selectedGarment.title}, ${displayPhone}`}
                className={`${focus} flex min-w-0 flex-1 items-center gap-2 rounded-l-xl px-2.5 py-1.5 transition-all duration-200 hover:bg-[#DCEAE1]`}
              >
                <span aria-hidden="true" className="shrink-0"><WhatsAppIcon className="size-5" /></span>
                <span className="grid gap-0.5 leading-tight">
                  <span className="text-[10px] font-semibold sm:text-[11px]">Chat with Our Tailors</span>
                  <span className="whitespace-nowrap text-xs font-bold tabular-nums">{displayPhone}</span>
                </span>
              </a>
              <button
                type="button"
                aria-label="Copy tailoring WhatsApp number"
                onClick={copyPhone}
                className={`${focus} grid min-w-11 shrink-0 place-items-center rounded-r-xl border-l border-[#C5D9CE] px-2 text-[10px] font-bold transition-all duration-200 hover:bg-[#DCEAE1]`}
              >
                {copied ? <Check aria-hidden="true" size={16} className="lg:hidden" /> : <Copy aria-hidden="true" size={15} className="lg:hidden" />}
                <span aria-hidden="true" className="hidden lg:inline">{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>
          </div>
          <p role="status" className={copied || copyFailed ? "mt-1 text-right text-[11px] font-medium text-[#1F4A37]" : "sr-only"}>
            {copied ? "Copied!" : copyFailed ? `Couldn’t copy. Number: ${displayPhone}` : ""}
          </p>
        </div>

        <div className="relative hidden rounded-2xl border border-[#E8D4DA] bg-[#FAF6F0]/90 p-6 shadow-[0_12px_30px_-24px_#8B233D70] backdrop-blur-sm lg:col-span-5 lg:block">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={`${display.className} text-2xl font-semibold leading-tight text-[#8B233D]`}>{selectedGarment.title}</h3>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D4DA] bg-[#F6EBEE] px-2.5 py-1 text-[11px] font-bold text-[#721B31]">
              <Clock3 aria-hidden="true" size={13} /> Typically {selectedGarment.turnaround}
            </span>
          </div>
          <ul className="mt-4 space-y-3 text-xs font-semibold text-ink/85">
            {pillars.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[#F6EBEE] text-[#8B233D]">
                  <Icon size={14} />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <svg aria-hidden="true" viewBox="0 0 240 18" preserveAspectRatio="none" className="mt-4 h-4 w-full text-[#8B233D]/35">
            <path d="M1 9h238M4 5v8m58-7v6m58-7v8m58-7v6m58-7v8" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
    </section>
  );
}
