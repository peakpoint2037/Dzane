"use client";

import { useEffect, useRef, useState } from "react";

type FeaturedVideoPlayerProps = {
  id: string;
  title: string;
  source: string;
  poster: string;
};

export default function FeaturedVideoPlayer({
  id,
  title,
  source,
  poster,
}: FeaturedVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !manuallyPaused.current) {
        void video.play().catch(() => {
          // Desktop visitors can still start playback with the button below.
        });
      }
    }, { threshold: 0.25 });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    manuallyPaused.current = !video.paused;
    if (manuallyPaused.current) {
      video.pause();
      return;
    }

    try {
      await video.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <>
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
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
        className="block aspect-video w-full bg-ink object-contain"
      >
        <source src={source} type="video/mp4" />
        Your browser does not support video playback.
      </video>
      <div className="hidden text-center md:block">
        <button
          type="button"
          aria-controls={`${id}-player`}
          aria-label={`${playing ? "Pause" : "Play"} ${title}`}
          onClick={togglePlayback}
          className="min-h-11 px-4 text-xs text-ink/70 underline underline-offset-4 hover:text-ink"
        >
          {playing ? "Pause video" : "Play video"}
        </button>
      </div>
    </>
  );
}
