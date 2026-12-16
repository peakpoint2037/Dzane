import { whatsappContacts } from "@/data/contacts";
import { WhatsAppIcon } from "./icons";

export default function TailoringWhatsApp() {
  const contact = whatsappContacts.find(({ role }) => role === "Stitching & Tailoring");
  if (!contact) return null;

  const displayNumber = "+" + contact.phone.replace(/^(91)(\d{5})(\d{5})$/, "$1 $2 $3");

  return (
    <a
      href={`https://wa.me/${contact.phone}?text=${encodeURIComponent(contact.message)}`}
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
