import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type CollectionBannerProps = {
  title: string;
  image: string | StaticImageData;
  imageAlt: string;
  imagePosition: string;
  children: ReactNode;
};

export default function CollectionBanner({ title, image, imageAlt, imagePosition, children }: CollectionBannerProps) {
  return (
    <section
      aria-labelledby="collection-banner-heading"
      className="relative isolate flex w-full flex-col overflow-hidden bg-linear-to-br from-[#faf7f2] via-[#faf7f2] to-[#f8e7eb] md:min-h-[clamp(26rem,43vw,42rem)] md:justify-center"
    >
      <div className="relative aspect-[6/5] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:absolute md:inset-y-0 md:right-0 md:w-[64%] md:aspect-auto md:[mask-image:linear-gradient(to_right,transparent,black_36%)]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="(min-width: 768px) 64vw, 100vw"
          className={`object-cover ${imagePosition}`}
        />
      </div>
      <div className="relative -mt-10 px-5 pb-8 text-center md:mt-0 md:px-0 md:py-12 md:text-left">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <div className="mx-auto max-w-sm md:mx-0 md:max-w-[40%]">
            <h1 id="collection-banner-heading" className="font-serif text-3xl leading-none text-[var(--cherry)] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 text-sm font-medium text-[#4d2330] sm:text-base">{children}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
