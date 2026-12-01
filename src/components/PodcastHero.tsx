import { useEffect, useRef, useState } from "react";
import { Headphones, Play, Pause, X, ArrowRight, Mic, Video, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Podcast {
  id: number;
  title: string;
  description: string;
  mediaType: "audio" | "video";
  audioUrl?: string;
  videoUrl?: string;
  coverImage?: string;
  audioPodcastImage?: string;
  author?: string;
  createdAt: string;
  duration?: number;
}

const PLAY_BTN =
  "w-full flex items-center justify-center gap-3 py-3.5 rounded-full font-semibold text-sm text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md shadow-blue-900/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed";

function formatEpisodeDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY || "";

const NATIVE_AUDIO_EXTENSIONS = [
  ".mp3", ".aac", ".ogg", ".opus", ".wma", ".m4a", ".wav",
  ".flac", ".alac", ".aiff", ".ape", ".mka", ".tta", ".wv",
  ".mid", ".midi", ".mp4", ".webm", ".3gp",
];

function isNativeAudioUrl(url: string): boolean {
  if (!url) return false;
  try {
    const clean = url.split("?")[0].toLowerCase();
    if (clean.includes("cloudinary.com") && clean.includes("/raw/")) {
      return true;
    }
    return NATIVE_AUDIO_EXTENSIONS.some((ext) => clean.endsWith(ext));
  } catch {
    return false;
  }
}

const audioControllers = new Map<number, () => void>();

function NativeAudioPlayer({
  src,
  title,
  autoPlay,
  onPlayingChange,
  podcastId,
}: {
  src: string;
  title: string;
  autoPlay?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  podcastId: number;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (autoPlay && audioRef.current && !playing) {
      toggle();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay]);

  useEffect(() => {
    audioControllers.set(podcastId, toggle);
    return () => {
      audioControllers.delete(podcastId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [podcastId]);

  const toggle = async () => {
    if (!audioRef.current) return;
    setError(null);
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      onPlayingChange?.(false);
    } else {
      setIsLoading(true);
      try {
        if (audioRef.current.readyState < 2) {
          await new Promise<void>((resolve, reject) => {
            const audio = audioRef.current!;
            const onCanPlay = () => {
              audio.removeEventListener("canplaythrough", onCanPlay);
              audio.removeEventListener("error", onError);
              resolve();
            };
            const onError = () => {
              audio.removeEventListener("canplaythrough", onCanPlay);
              audio.removeEventListener("error", onError);
              reject(new Error("Failed to load audio"));
            };
            audio.addEventListener("canplaythrough", onCanPlay);
            audio.addEventListener("error", onError);
            audio.load();
          });
        }
        await audioRef.current.play();
        setPlaying(true);
        onPlayingChange?.(true);
      } catch (err) {
        console.error("Audio play error:", err);
        setError("Could not play audio. Please try again.");
        setPlaying(false);
        onPlayingChange?.(false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const onTimeUpdate = () => {
    if (!audioRef.current) return;
    const cur = audioRef.current.currentTime;
    const dur = audioRef.current.duration || 0;
    setCurrentTime(cur);
    setProgress(dur > 0 ? (cur / dur) * 100 : 0);
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setError(null);
    }
  };

  const onEnded = () => {
    setPlaying(false);
    onPlayingChange?.(false);
  };

  const onError = () => {
    setError("Failed to load audio file");
    setPlaying(false);
    setIsLoading(false);
    onPlayingChange?.(false);
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const val = Number(e.target.value);
    const dur = audioRef.current.duration || 0;
    if (dur > 0) {
      audioRef.current.currentTime = (val / 100) * dur;
      setProgress(val);
    }
  };

  const fmt = (s: number) => {
    if (!isFinite(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full mt-auto space-y-2">
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        controlsList="nodownload"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
        onError={onError}
      />
      {error && (
        <div className="text-xs text-red-500 text-center bg-red-50 px-3 py-2 rounded-lg">
          {error}
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-slate-400 tabular-nums w-9">
          {fmt(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={progress}
          onChange={seek}
          aria-label="Seek audio"
          className="flex-1 h-1.5 rounded-full accent-blue-600 cursor-pointer bg-slate-100"
        />
        <span className="text-[10px] text-slate-400 tabular-nums w-9 text-right">
          {fmt(duration)}
        </span>
      </div>
      <button
        onClick={toggle}
        disabled={isLoading}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        className={PLAY_BTN}
      >
        {isLoading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : playing ? (
          <Pause size={18} />
        ) : (
          <Play size={18} />
        )}
        {isLoading ? "Loading…" : playing ? "Pause Episode" : "Play Episode"}
      </button>
    </div>
  );
}

// ── Iframe audio player ──────────────────────────────────────────────────────
function IframeAudioPlayer({
  src,
  title,
  active,
  onActivate,
}: {
  src: string;
  title: string;
  active: boolean;
  onActivate: () => void;
}) {
  const safeUrl = (() => {
    try {
      const u = new URL(src);
      if (u.hostname.includes("cloudinary.com")) {
        u.searchParams.set("fl_attachment", "false");
      }
      return u.toString();
    } catch {
      return src;
    }
  })();

  if (!active) {
    return (
      <button
        onClick={onActivate}
        className={PLAY_BTN}
      >
        <Play size={18} />
        Play Episode
      </button>
    );
  }

  return (
    <div className="space-y-1">
      {/* Negative margin breaks out of the p-6 card padding so iframe is full-bleed */}
      <div
        className="overflow-hidden rounded-xl border border-slate-200"
        style={{ marginLeft: "-1.5rem", marginRight: "-1.5rem" }}
      >
        <iframe
          src={safeUrl}
          title={title}
          sandbox="allow-same-origin allow-scripts allow-presentation"
          style={{ width: "100%", height: "152px", display: "block", border: "none" }}
          allow="autoplay"
        />
      </div>
      <p className="text-[10px] text-slate-400 text-center">
        Streaming — no download
      </p>
    </div>
  );
}

// ── Cover image ───────────────────────────────────────────────────────────────
function CoverImage({ src, title }: { src?: string; title: string }) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <div className="w-full h-48 md:h-52 flex items-center justify-center bg-linear-to-br from-blue-700 via-blue-800 to-red-600">
        <Headphones size={40} className="text-white/60" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-48 md:h-52 overflow-hidden">
      <img
        src={src}
        alt={`Cover art for ${title}`}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        draggable={false}
      />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function LatestPodcasts() {
  const navigate = useNavigate();

  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIframeId, setActiveIframeId] = useState<number | null>(null);
  const [autoPlayAudioId] = useState<number | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<number | null>(null);

  const BASE_URL = CLIENT_KEY.endsWith("/")
    ? CLIENT_KEY.slice(0, -1)
    : CLIENT_KEY;

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/podcasts`);
        if (!res.ok) throw new Error("Failed to fetch podcasts");
        const data: Podcast[] = await res.json();
        const latestThree = data
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
          .slice(0, 3);
        setPodcasts(latestThree);
      } catch (err) {
        console.error("Podcast fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPodcasts();
  }, [BASE_URL]);

  if (loading) {
    return (
      <section className="py-12 md:py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 py-16">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-2 border-slate-100" />
            <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-t-blue-600 border-r-red-500 animate-spin" />
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">
            Loading episodes
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
            <Headphones size={14} />
            Featured Podcasts
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
            Latest <span className="text-red-600">Episodes</span>
          </h2>
          <p className="mt-5 text-gray-600 text-lg leading-relaxed">
            Listen to inspiring podcasts, interviews, student voices, cultural
            discussions, and educational content created to make French learning
            engaging and accessible.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="w-10 h-1 rounded-full bg-blue-700" />
            <span className="w-10 h-1 rounded-full bg-gray-200" />
            <span className="w-10 h-1 rounded-full bg-red-600" />
          </div>
        </div>

        {podcasts.length === 0 ? (
          <div className="text-center pb-6 text-slate-400 italic">
            No episodes available yet. Check back soon.
          </div>
        ) : (
        <div className="grid gap-6 md:gap-8 md:grid-cols-3">
        {podcasts.map((podcast) => {
          const isAudio = podcast.mediaType === "audio";
          const isVideo = podcast.mediaType === "video";
          const audioSrc = podcast.audioUrl || "";
          const useNativePlayer = isAudio && isNativeAudioUrl(audioSrc);
          const useIframeAudio = isAudio && audioSrc && !useNativePlayer;
          const isIframeActive = activeIframeId === podcast.id;
          const coverImage = podcast.audioPodcastImage || podcast.coverImage;

          return (
            <article
              key={podcast.id}
              className="group relative rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative">
                <CoverImage src={coverImage} title={podcast.title} />
                <span
                  className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                    isAudio
                      ? "bg-blue-600/90 text-white border-blue-400/30"
                      : "bg-red-600/90 text-white border-red-400/30"
                  }`}
                >
                  {isAudio ? <Mic size={12} /> : <Video size={12} />}
                  {isAudio ? "Audio" : "Video"}
                </span>
              </div>

              <div className="p-6 md:p-7 flex flex-col flex-1">
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2">
                  {podcast.title}
                </h3>

                {podcast.author && (
                  <p className="text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wide">
                    {podcast.author}
                  </p>
                )}

                <p className="text-slate-500 text-sm mb-5 line-clamp-3 leading-relaxed">
                  {podcast.description}
                </p>

                {useNativePlayer && (
                  <div className="mt-auto">
                    <NativeAudioPlayer
                      src={audioSrc}
                      title={podcast.title}
                      autoPlay={autoPlayAudioId === podcast.id}
                      podcastId={podcast.id}
                      onPlayingChange={(playing) => {
                        if (playing) {
                          setPlayingAudioId(podcast.id);
                        } else if (playingAudioId === podcast.id) {
                          setPlayingAudioId(null);
                        }
                      }}
                    />
                  </div>
                )}

                {useIframeAudio && (
                  <div className="mt-auto">
                    <IframeAudioPlayer
                      src={audioSrc}
                      title={podcast.title}
                      active={isIframeActive}
                      onActivate={() => setActiveIframeId(podcast.id)}
                    />
                    {isIframeActive && (
                      <button
                        onClick={() => setActiveIframeId(null)}
                        className="w-full flex items-center justify-center gap-2 py-2 mt-1 text-sm font-semibold text-slate-400 hover:text-red-600 transition"
                      >
                        <X size={14} />
                        Close player
                      </button>
                    )}
                  </div>
                )}

                {isAudio && !audioSrc && (
                  <div className="mt-auto p-4 rounded-xl bg-slate-50 border border-slate-100 text-center text-slate-400 text-sm">
                    No audio available
                  </div>
                )}

                {isVideo && podcast.videoUrl && (
                  <div className="mt-auto space-y-2">
                    {!isIframeActive && (
                      <button
                        onClick={() => setActiveIframeId(podcast.id)}
                        className={PLAY_BTN}
                      >
                        <Play size={18} />
                        Play Episode
                      </button>
                    )}

                    {isIframeActive && (
                      <>
                        <iframe
                          src={podcast.videoUrl}
                          title={podcast.title}
                          sandbox="allow-same-origin allow-scripts allow-presentation"
                          className="w-full h-44 rounded-xl border border-slate-200"
                        />
                        <button
                          onClick={() => setActiveIframeId(null)}
                          className="w-full flex items-center justify-center gap-2 py-2 text-sm font-semibold text-slate-500 hover:text-red-600 transition"
                        >
                          <X size={14} />
                          Close player
                        </button>
                      </>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
                  <Calendar size={13} className="shrink-0" />
                  <span>{formatEpisodeDate(podcast.createdAt)}</span>
                </div>
              </div>
            </article>
          );
        })}
        </div>
        )}

        <div className="w-full flex justify-center items-center mt-6">
          <button
            type="button"
            onClick={() => navigate("/podcast")}
            className="group inline-flex items-center gap-3 bg-linear-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-red-900/20 transition-all active:scale-95"
          >
            Explore all podcasts
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}