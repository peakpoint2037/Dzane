import Image from "next/image";
import TailoringWhatsApp from "./TailoringWhatsApp";

const sections = [
  {
    id: "blouses", title: "Saree Blouses", image: "/images/blouse-front-back-guide.webp",
    alt: "Dusty rose saree blouse on dress forms, shown from the front and back",
    caption: "Front and back views of the same blouse. AI-generated style reference.",
    intro: "Choose the front neckline, back design, and fit separately. A sweetheart front can go with a U-back, for example.",
    options: [
      ["Front necklines", "Round, V-neck, square, sweetheart, boat, and high neck. Choose the depth and width based on how much coverage you prefer."],
      ["Back designs", "Choose a closed back for coverage, a U- or V-back for an open shape, or a keyhole for a smaller opening. A tie with tassels can finish an open back."],
      ["Darts or princess cut", "Darts shape the blouse at specific points. Princess cut uses long, curved seams to shape the bust and waist."],
      ["Sleeves and finishing", "Discuss cap, short, elbow-length, or three-quarter sleeves. Ask about lining, front or back hooks, and whether your fabric can support the design."],
    ],
  },
  {
    id: "kurti-cuts", title: "Kurti and Churidar Tops", image: "/images/fabric-finds-christmas-portrait.webp",
    alt: "Red churidar outfit with a matching dupatta", caption: "Churidar outfit styling reference.",
    intro: "Choose the shape of the top first, then decide the neckline, sleeve length, hem length, and side slits.",
    options: [
      ["Straight cut", "Falls nearly straight through the hips. Side slits can give you more room to walk and sit."],
      ["A-line kurti", "Widens gradually towards the hem. Choose a gentle flare for everyday wear or more movement for an occasion."],
      ["Princess-cut top", "Curved panels shape the bust and waist. These seams can be used on a straight or flared top."],
      ["Anarkali", "A fitted upper section opens into a fuller skirt. The length and amount of flare affect how much fabric you will need."],
      ["Empire-line top", "A seam sits just below the bust, with the fabric falling loosely below it."],
      ["Panelled or kali cut", "Several panels create the shape and flare. Ask how the seams will sit if your fabric has large prints or a border."],
      ["Short kurti or tunic", "A shorter hem works well with straight or wide-leg pants. Decide the length while wearing the bottoms you plan to pair with it."],
    ],
  },
  {
    id: "pants", title: "Pants and Salwars", image: "/images/fabric-finds-ivory.webp",
    alt: "Seated model wearing ivory festive trousers with a matching top and dupatta", caption: "Ivory trousers paired with a matching top.",
    intro: "Tell us how you like your pants to sit at the waist and how much room you want through the thigh and ankle.",
    options: [
      ["Churidar pants", "Taper closely towards the ankle, with extra length that forms soft folds at the bottom."],
      ["Straight pants", "Keep a more even width through the lower leg. Ask for ankle or full length."],
      ["Cigarette pants", "A slim, tapered shape, often finished at the ankle. Check the calf and ankle opening for comfort."],
      ["Salwar and Patiala", "A salwar is roomy through the leg and narrows at the ankle. A Patiala uses deeper pleats for a fuller drape."],
      ["Palazzo pants", "A wide leg with extra room through the lower half. Lightweight fabrics give a softer drape."],
      ["Waistband and details", "Discuss elastic, a drawstring, or a fitted waistband with a zip. Bring a pair you like to show the rise, length, and pocket placement."],
    ],
  },
  {
    id: "nighties", title: "Nighty Stitching and Shaping", image: "/images/nighty-fabrics-sage.webp",
    alt: "Sage green cotton nighty with soft gathers below the yoke", caption: "A gathered front in sage green cotton.",
    intro: "Tell us whether you want a loose fit all over or a neater fit at the shoulders with more room below.",
    options: [
      ["Relaxed straight fit", "An easy shape with room through the waist and hips. Check the hem width so it is comfortable to walk in."],
      ["Gentle A-line fit", "A neater upper fit opens towards the hem, giving you more room through the hips and legs."],
      ["Gathered yoke", "Fabric gathers under the upper panel for extra room through the body. You can ask for light or fuller gathers."],
      ["Light shaping", "Ask about gently shaped side seams if you prefer a little definition through the waist."],
      ["Openings and details", "Discuss a pull-on neck, a short front button opening, or a full button front, plus sleeves, length, and pockets."],
    ],
  },
];

export default function StitchingGuide() {
  return (
    <section aria-labelledby="stitching-guide-title" className="bg-[#fbf3e8] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 id="stitching-guide-title" className="font-serif text-3xl text-[#521025] sm:text-4xl">Your Stitching Style Guide</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">Browse styles to discuss with our tailors. Fabric, fit, and finishing details determine the final design and quote.</p>
        <nav aria-label="Stitching guide sections" className="mt-5 flex flex-wrap gap-2">
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#c9a49d] bg-white/60 px-4 py-2 text-sm font-semibold text-[#65182e] hover:bg-white">{title}</a>
          ))}
        </nav>
        <div className="mt-7 grid gap-5">
          {sections.map(({ id, title, image, alt, caption, intro, options }) => (
            <article key={id} id={id} aria-labelledby={`${id}-heading`} className="grid scroll-mt-36 overflow-hidden rounded-2xl border border-[#ead5c2] bg-[#fffaf3] md:grid-cols-[2fr_3fr]">
              <figure className="border-b border-[#ead5c2] bg-[#f2e4d3] md:self-start md:border-b-0">
                <div className={`relative ${id === "blouses" ? "aspect-[3/2]" : "aspect-[4/5] max-md:max-h-[27rem]"}`}>
                  <Image src={image} alt={alt} fill sizes="(min-width: 768px) 40vw, 95vw" className={id === "blouses" ? "object-contain" : "object-cover object-top"} />
                </div>
                <figcaption className="px-4 py-3 text-xs text-ink/70">{caption}</figcaption>
              </figure>
              <div className="px-4 py-5 sm:px-7 sm:py-7">
                <h3 id={`${id}-heading`} className="font-serif text-2xl text-[#521025] sm:text-3xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{intro}</p>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  {options.map(([name, description]) => (
                    <div key={name} className="rounded-lg border border-[#ead5c2] px-3 py-3">
                      <dt className="text-sm font-semibold text-[#521025]">{name}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink/75">{description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-col gap-4 rounded-xl border border-[#ead5c2] bg-[#fffaf3] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="text-sm text-ink/80">Send a reference photo and tell us which cut, sleeves, and fit you prefer.</p>
          <TailoringWhatsApp />
        </div>
      </div>
    </section>
  );
}
