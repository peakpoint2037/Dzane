"use client";

import { useEffect, useRef } from "react";

type FeaturedVideoPlayerProps = {
  id: string;
  source: string;
  poster: string;
};

export default function FeaturedVideoPlayer({
  id,
  source,
  poster,
}: FeaturedVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            // Autoplay may be blocked by browser settings.
          });
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      id={`${id}-player`}
      autoPlay
      muted
      loop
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
  );
}
