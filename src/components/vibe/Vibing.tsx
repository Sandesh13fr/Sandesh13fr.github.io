"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Return from "@/components/ui/Return";
import { SlideToVibeButton } from "@/components/vibe/SlideToVibeButton";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Pause,
  Play,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const audioFiles = ["/audio/song1.mp3"];

const cyclingImages = [
  "/images/monkeys/monkey-1.png",
  "/images/monkeys/monkey-2.png",
  "/images/monkeys/monkey-3.png",
  "/images/monkeys/monkey-4.png",
  "/images/monkeys/monkey-5.png",
];

const ANGRY_MESSAGES = [
  "Bruh, you just killed the vibe! Top 10 Anime Betrayals",
  "Not cool, bro. Not cool.",
  "Who gave you the aux?",
  "Explain yourself.",
  "Unbelievable! Ruined it.",
];

export default function Vibing() {
  const [mounted, setMounted] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const [isMuted, setIsMuted] = useState(false);

  const [currentSong, setCurrentSong] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isChangingSong, setIsChangingSong] = useState(false);

  const [pauseCount, setPauseCount] = useState(0);
  const [showAngryState, setShowAngryState] = useState(false);

  const [showSongModal, setShowSongModal] = useState(false);
  const [songSuggestion, setSongSuggestion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setMounted(true);
    const randomSong =
      audioFiles[Math.floor(Math.random() * audioFiles.length)];
    setCurrentSong(randomSong);
  }, []);

  useEffect(() => {
    if (!hasEntered || !isPlaying) return;
    const id = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % cyclingImages.length);
    }, 4000);
    return () => clearInterval(id);
  }, [hasEntered, isPlaying]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (hasEntered && !isPlaying) {
      timeout = setTimeout(() => {
        setShowAngryState(true);
      }, 2000);
    } else {
      setShowAngryState(false);
    }
    return () => clearTimeout(timeout);
  }, [hasEntered, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.2;

    if (isPlaying && !isMuted) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() =>
          console.log("Autoplay waiting for user interaction")
        );
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, isMuted, currentSong]);

  const handleEnter = () => {
    if (hasEntered || isPreparing) return;

    setIsPreparing(true);

    setTimeout(() => {
      setHasEntered(true);
      setIsPlaying(true);
      setIsPreparing(false);
    }, 600);
  };

  const handleTogglePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      setPauseCount((prev) => prev + 1);
    } else {
      setIsPlaying(true);
    }
  };

  const handleChangeSong = () => {
    if (isChangingSong) return;
    setIsChangingSong(true);
    const availableSongs = audioFiles.filter((song) => song !== currentSong);
    const newSong =
      availableSongs.length > 0
        ? availableSongs[Math.floor(Math.random() * availableSongs.length)]
        : currentSong;

    setIsPlaying(false);
    setTimeout(() => {
      setCurrentSong(newSong);
      setIsPlaying(true);
      setIsChangingSong(false);
    }, 300);
  };

  const handleSubmitSong = async () => {
    if (!songSuggestion.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const res = await fetch("/api/song-suggestion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ song: songSuggestion.trim() }),
      });

      if (!res.ok) throw new Error("failed to submit");

      setSubmitStatus("success");
      setSongSuggestion("");

      setTimeout(() => {
        setShowSongModal(false);
        setSubmitStatus("idle");
      }, 1500);
    } catch (e) {
      console.error(e);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAngryMessage = () => {
    const index = Math.max(0, pauseCount - 1) % ANGRY_MESSAGES.length;
    return ANGRY_MESSAGES[index];
  };

  if (!mounted) return <div className="min-h-[100dvh] w-full bg-background" />;

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col items-center justify-center overflow-hidden relative px-4">
      {currentSong && (
        <audio ref={audioRef} src={currentSong} loop preload="auto" />
      )}

      <div className="relative w-full max-w-4xl flex flex-col items-center justify-center min-h-[500px]">
        <div className="mb-8 z-50">
          <Return href="/" label="return" />
        </div>

        <AnimatePresence mode="popLayout">
          {hasEntered ? (
            <motion.div
              key="vibes-content"
              className="flex flex-col items-center w-full"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="relative h-72 w-72 md:h-96 md:w-96 flex items-center justify-center mb-8 mt-4">
                <AnimatePresence mode="wait">
                  {showAngryState ? (
                    <motion.div
                      key="angry"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="text-center z-10"
                    >
                      <h2 className="text-2xl md:text-4xl font-bold text-red-400 drop-shadow-lg leading-tight text-balance">
                        {getAngryMessage()}
                      </h2>
                      <div className="relative w-24 h-24 mx-auto mt-4">
                        <Image
                          src="/avatar/avatar-angry.png"
                          alt="Paused reaction"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="vibing-monke"
                      className="relative w-full h-full"
                    >
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={currentImageIndex}
                          initial={{
                            opacity: 0,
                            scale: 0.96,
                          }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.98,
                          }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={cyclingImages[currentImageIndex]}
                            alt="Vibing character"
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                          />
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.div
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="flex items-center gap-6 bg-secondary/40 backdrop-blur-md px-8 py-4 rounded-full border border-border/60 shadow-xl z-20"
              >
                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  aria-label={isPlaying ? "Pause audio" : "Play audio"}
                  className="hover:text-primary transition-[color,transform] duration-150 ease-out active:scale-[0.96] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                >
                  {isPlaying ? <Pause size={22} /> : <Play size={22} />}
                </button>
                <div className="w-px h-6 bg-border/60" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  className={cn(
                    "transition-[color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full",
                    isMuted ? "text-muted-foreground" : "text-primary"
                  )}
                >
                  {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
                </button>
                <button
                  type="button"
                  onClick={handleChangeSong}
                  disabled={isChangingSong}
                  aria-label="Restart or change track"
                  className="hover:text-primary transition-[color,transform] duration-150 ease-out enabled:active:scale-[0.96] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                >
                  <RotateCcw
                    size={22}
                    className={cn(isChangingSong && "animate-spin")}
                  />
                </button>
                <div className="w-px h-6 bg-border/60" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setShowSongModal(true)}
                  aria-label="Send song recommendation"
                  className="hover:text-primary transition-[color,transform] duration-150 ease-out active:scale-[0.96] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                >
                  <Send size={22} />
                </button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="slider-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-6 z-10 w-full"
            >
              <div className="w-full max-w-sm flex justify-center">
                <SlideToVibeButton
                  onUnlock={handleEnter}
                  disabled={!currentSong || isPreparing}
                  label={isPreparing ? "Loading..." : "Slide to Vibe"}
                />
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground/70">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>caution: audio incoming</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showSongModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overscroll-contain">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowSongModal(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="song-request-title"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.99, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative bg-card border border-border/60 p-6 rounded-xl w-full max-w-sm shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h3
                  id="song-request-title"
                  className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Song request
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSongModal(false)}
                  aria-label="Close song request dialog"
                  className="text-muted-foreground hover:text-foreground transition-colors rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X size={18} />
                </button>
              </div>

              <Input
                autoFocus
                aria-label="Song name or URL"
                className="w-full"
                placeholder="Song name or URL..."
                value={songSuggestion}
                onChange={(e) => setSongSuggestion(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmitSong()}
              />

              <Button
                onClick={handleSubmitSong}
                disabled={isSubmitting || !songSuggestion.trim()}
                className="w-full mt-4 h-11 text-sm font-medium rounded-lg"
              >
                {isSubmitting
                  ? "Sending..."
                  : submitStatus === "success"
                  ? "Sent!"
                  : "Send recommendation"}
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
