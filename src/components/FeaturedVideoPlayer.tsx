"use client";

import { useEffect, useRef } from "react";

type FeaturedVideoPlayerProps = {
  id: string;
  source: string;
  hdrSource?: string;
  poster: string;
  playOnDemand?: boolean;
};

export default function FeaturedVideoPlayer({
  id,
  source,
  hdrSource,
  poster,
  playOnDemand = false,
}: FeaturedVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || playOnDemand) return;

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
  }, [playOnDemand]);

  return (
    <video
      ref={videoRef}
      id={`${id}-player`}
      controls={playOnDemand}
      autoPlay={!playOnDemand}
      muted={!playOnDemand}
      loop={!playOnDemand}
      disablePictureInPicture
      playsInline
      preload="metadata"
      poster={poster}
      width={playOnDemand ? 1920 : 1280}
      height={playOnDemand ? 1080 : 720}
      aria-labelledby={id}
      className="block aspect-video w-full bg-ink object-contain"
    >
      {hdrSource && (
        <source
          src={hdrSource}
          type='video/mp4; codecs="hvc1.2.4.L120.B0, mp4a.40.2"'
          media="(dynamic-range: high)"
        />
      )}
      <source src={source} type="video/mp4" />
      Your browser does not support video playback.
    </video>
  );
}
