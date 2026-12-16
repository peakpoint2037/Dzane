import { whatsappContacts } from "@/data/contacts";

export default function FabricPhotoNote({ product }: { product?: string }) {
  const contact = whatsappContacts.find(({ role }) => role === "Stitching & Tailoring") ?? whatsappContacts[0];
  const message = product
    ? `Hi DZANE! Could you send me photos of the actual fabric for ${product}, unfolded and in natural light?`
    : "Hi DZANE! Could you send me photos of the actual fabric, unfolded and in natural light?";

  return (
    <aside aria-label="About fabric photos" className="mx-auto my-5 max-w-xl rounded-lg border border-ink/15 bg-cream px-4 py-3 text-sm leading-relaxed text-ink">
      <p><strong>About fabric photos.</strong> AI-generated model images are styling previews based on folded fabric photos. The actual colour, print placement, drape and stitched finish may differ.</p>
      <a
        href={`https://wa.me/${contact.phone}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex min-h-11 items-center font-semibold text-olive underline underline-offset-4"
      >
        Ask for actual fabric photos on WhatsApp
      </a>
    </aside>
  );
}
