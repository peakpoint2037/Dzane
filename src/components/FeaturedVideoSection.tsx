import Link from "next/link";
import type { ReactNode } from "react";
import FeaturedVideoPlayer from "./FeaturedVideoPlayer";

type FeaturedVideoProps = {
  id: string;
  title: string;
  source: string;
  hdrSource?: string;
  poster: string;
  playOnDemand?: boolean;
  href: string;
  linkLabel: string;
  children?: ReactNode;
};

export default function FeaturedVideoSection({
  id,
  title,
  source,
  hdrSource,
  poster,
  playOnDemand,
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
        <FeaturedVideoPlayer
          id={id}
          source={source}
          hdrSource={hdrSource}
          poster={poster}
          playOnDemand={playOnDemand}
        />
        <div className="mt-6 text-center">
          {children && (
            <div className="mx-auto mb-6 max-w-xl space-y-2 px-6 text-sm text-ink/80 sm:text-base">
              {children}
            </div>
          )}
          <Link href={href} className="inline-block rounded-full bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light">
            {linkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
