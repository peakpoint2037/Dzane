import Link from "next/link";
import type { ReactNode } from "react";

type FeaturedVideoProps = {
  id: string;
  title: string;
  source: string;
  poster: string;
  href: string;
  linkLabel: string;
  children?: ReactNode;
};

export default function FeaturedVideoSection({
  id,
  title,
  source,
  poster,
  href,
  linkLabel,
  children,
}: FeaturedVideoProps) {
  return (
    <section className="border-t border-ink/10 bg-cream py-12" aria-labelledby={id}>
      <div className="w-full">
        <div className="mb-6 text-center">
          <p className="text-xs uppercase tracking-widest text-gold">Discover DZANE</p>
          <h2 id={id} className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
            {title}
          </h2>
        </div>
        <video
          autoPlay
          muted
          loop
          controls
          controlsList="nodownload"
          disablePictureInPicture
          playsInline
          preload="metadata"
          poster={poster}
          width={1280}
          height={720}
          aria-labelledby={id}
          className="block aspect-video w-full bg-ink object-contain"
        >
          <source src={source} type="video/mp4" />
          Your browser does not support video playback.
        </video>
        <div className="mt-6 text-center">
          {children && (
            <div className="mx-auto mb-6 max-w-xl space-y-2 px-6 text-sm text-ink/80 sm:text-base">
              {children}
            </div>
          )}
          <Link href={href} className="inline-block rounded-sm bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light">
            {linkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
