"use client";

import { useEffect, useRef, useState } from "react";

export function ThemeSongButton({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.preload = "none";
    audioRef.current = audio;

    const onEnded = () => setIsPlaying(false);
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, [src]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      setHasError(false);
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      setHasError(true);
      setIsPlaying(false);
    }
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={toggle}
        className="text-sm font-semibold text-foreground/80 underline underline-offset-4 hover:text-foreground"
      >
        {isPlaying ? "테마송 일시정지" : "샵 테마송 듣기"}
      </button>
      {hasError ? (
        <p className="mt-2 text-xs text-foreground/60">
          음원 파일을 못 찾았어요. `public/theme-song.mp3` 파일이 있는지 확인해
          주세요.
        </p>
      ) : null}
    </div>
  );
}

