import { useEffect, useRef, useState } from 'react';
import introVideo from '../assets/top_heights_intro.mp4';

export default function AppIntro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!open) return;
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => setOpen(false));
  }, [open]);

  if (!open) return null;

  return <div className="app-intro" role="dialog" aria-label="Top Heights introduction">
    <video
      ref={videoRef}
      className="app-intro-video"
      autoPlay
      muted
      playsInline
      preload="auto"
      onEnded={() => setOpen(false)}
      onError={() => setOpen(false)}
      aria-label="Top Heights Electricals introduction"
    >
      <source src={introVideo} type="video/mp4" />
    </video>
    <button className="app-intro-skip" type="button" onClick={() => setOpen(false)}>Skip introduction</button>
  </div>;
}

