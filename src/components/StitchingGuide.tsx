const sections = [
  {
    id: "blouses", title: "Saree Blouses",
    options: [
      "Round neck",
      "V-neck",
      "Square neck",
      "Sweetheart neck",
      "Boat neck",
      "High neck",
      "Closed back",
      "U-back",
      "V-back",
      "Keyhole back",
      "Tie-back with tassels",
      "Darted blouse",
      "Princess-cut blouse",
      "Cap sleeves",
      "Short sleeves",
      "Elbow-length sleeves",
      "Three-quarter sleeves",
    ],
  },
  {
    id: "kurti-cuts", title: "Kurti and Churidar Tops",
    options: [
      "Straight cut",
      "A-line kurti",
      "Princess-cut top",
      "Anarkali",
      "Empire-line top",
      "Panelled or kali cut",
      "Short kurti or tunic",
    ],
  },
  {
    id: "pants", title: "Pants and Salwars",
    options: [
      "Churidar pants",
      "Straight pants",
      "Cigarette pants",
      "Salwar",
      "Patiala",
      "Palazzo pants",
      "Elastic waistband",
      "Drawstring waistband",
      "Fitted zip waistband",
    ],
  },
  {
    id: "nighties", title: "Nighty Stitching and Shaping",
    options: [
      "Relaxed straight fit",
      "Gentle A-line fit",
      "Gathered yoke",
      "Light shaping",
      "Pull-on neck",
      "Short button front",
      "Full button front",
    ],
  },
];

export default function StitchingGuide() {
  return (
    <section aria-labelledby="stitching-guide-title" className="bg-[#fbf3e8] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 id="stitching-guide-title" className="font-serif text-3xl text-[var(--cherry)] sm:text-4xl">Your Stitching Style Guide</h2>
        <nav aria-label="Stitching guide sections" className="mt-5 flex flex-wrap gap-2">
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#c9a49d] bg-white/60 px-4 py-2 text-sm font-semibold text-[var(--cherry)] hover:bg-white">{title}</a>
          ))}
        </nav>
        <div className="mt-7 grid gap-5">
          {sections.map(({ id, title, options }) => (
            <article key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-36 overflow-hidden rounded-2xl border border-[#ead5c2] bg-[#fffaf3]">
              <div className="px-4 py-5 sm:px-7 sm:py-7">
                <h3 id={`${id}-heading`} className="font-serif text-2xl text-[var(--cherry)] sm:text-3xl">{title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {options.map((name) => (
                    <li key={name} className="rounded-lg border border-[#ead5c2] px-3 py-2 text-sm font-semibold text-[var(--cherry)]">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
