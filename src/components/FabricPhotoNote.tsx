import { whatsappContacts } from "@/data/contacts";

export default function FabricPhotoNote({ product }: { product?: string }) {
  const contact = whatsappContacts.find(({ role }) => role === "Stitching & Tailoring") ?? whatsappContacts[0];
  const message = product
    ? `Hi DZANE! Could you send me photos of the actual fabric for ${product}, unfolded and in natural light?`
    : "Hi DZANE! Could you send me photos of the actual fabric, unfolded and in natural light?";

  return (
    <aside aria-label="About fabric photos" className="mx-auto my-3 max-w-xl rounded-lg border border-ink/15 bg-cream px-3 py-1 text-xs leading-snug text-ink">
      <p className="pt-1">AI styling previews may differ from the actual fabric.</p>
      <a
        href={`https://wa.me/${contact.phone}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center font-semibold text-olive underline underline-offset-2"
      >
        Get real fabric photos on WhatsApp
      </a>
    </aside>
  );
}
