/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useMemo, useRef } from "react";
import {
  ArrowRight,
  PlayCircle,
  Book,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  Search,
  Trophy,
  Volume2,
  Layers,
  CheckCircle2,
  XCircle,
  Video,
  AlignLeft,
  ListOrdered,
  Link2,
  ToggleLeft,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import img1 from "../assets/img/_A1A4707.jpg";
import img2 from "../assets/img/surprised-schoolboy-with-book.jpg";
import img3 from "../assets/img/smiling-schoolgirl-with-backpack.jpg";
// import img4 from "../assets/img/medium-shot-senior-man-education-concept.jpg";
import img5 from "../assets/img/pexels-vizito-visitor-management-system-297236022-13323678.jpg"
import img6 from "../assets/img/adult-educator.jpg";

const childrenBg = img2;
const adolescentBg = img3;
const adultBg = img6;

const a1Bg = "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80";
const a2Bg = "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80";
const b1Bg = img5
const b2Bg = "https://images.unsplash.com/photo-1535515384173-d74166f26820?w=800&q=80";

// ─────────────────────────────────────────────
// INTERFACES
// ─────────────────────────────────────────────
interface MCQQuestion {
  type?: "mcq";
  question: string;
  options: string[];
  correctAnswer: number[]; // was number
}
interface TrueFalseQuestion {
  type: "true_false";
  question: string;
  options: string[];
}
interface MatchingQuestion {
  type: "matching";
  question: string;
  pairs: { left: string; right: string }[];
}
interface SequencingQuestion {
  type: "sequencing" | "ordering";
  question: string;
  correctAnswer: string[];
  sequence: string[];
  items?: string[];
}
interface GapFillingQuestion {
  type: "gap_filling";
  question: string;
  correctAnswer: string;
}
interface FillInBlankQuestion {
  type: "fill_in_blank";
  question: string;
  blanks: string[];
}
interface ShortAnswerQuestion {
  type: "short_answer";
  question: string;
  correctAnswer: string;
}
interface EssayQuestion {
  type: "essay";
  question: string;
  sampleAnswer?: string;
}

type AnyQuestion =
  | MCQQuestion
  | TrueFalseQuestion
  | MatchingQuestion
  | SequencingQuestion
  | GapFillingQuestion
  | FillInBlankQuestion
  | ShortAnswerQuestion
  | EssayQuestion;

type DifficultyLevel =
  | "Beginner (A1)"
  | "Elementary (A2)"
  | "Intermediate (B1)"
  | "Upper Intermediate (B2)";

type ExerciseAudience = "Children" | "Adolescents" | "Adults";

/** Category values from /api/exercise-resources */
type ResourceCategory = "Adolescents" | "Adults";

interface Exercise {
  id: number;
  title: string;
  description: string;
  exerciseType: string;
  difficulty: DifficultyLevel;
  audience: ExerciseAudience;
  mediaUrl?: string;
  publishedAt: string | null;
  content: AnyQuestion[];
  podcastId?: number | null;
  isEmbed?: boolean;
  embedUrl?: string | null;
}
interface PodcastMedia {
  id: number;
  mediaUrl: string;
  mediaType?: string;
}
interface H5PContent {
  id: number;
  title: string;
  description: string;
  embedUrl: string;
  difficulty: DifficultyLevel;
  category: ResourceCategory;
  embedImage?: string | null;
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const MOCK_HERO = {
  title: "Master Your Skills",
  description:
    "Engage with our interactive French language exercises designed to improve linguistic precision.",
  mediaUrl: img1,
};

const extractIframeUrl = (embedCode: string): string | null => {
  if (!embedCode) return null;
  if (embedCode.startsWith("http")) return embedCode;
  const srcMatch = embedCode.match(/<iframe[^>]+src\s*=\s*["']([^"']+)["'][^>]*>/i);
  if (srcMatch && srcMatch[1]) return srcMatch[1].trim();
  const urlMatch = embedCode.match(/(https?:\/\/[^\s"<>]+)/);
  if (urlMatch) return urlMatch[1];
  return null;
};

const isEmbedContent = (content: any): boolean => {
  if (typeof content !== "string") return false;
  return content.includes("h5p.com") || content.includes("<iframe") || content.startsWith("http");
};

const isVideoUrl = (url: string) =>
  /\.(mp4|webm|ogg|mov)(\?|$)/i.test(url) ||
  url.includes("youtube.com") ||
  url.includes("youtu.be") ||
  url.includes("vimeo.com");

// const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "");

const DIFFICULTIES: DifficultyLevel[] = [
  "Beginner (A1)",
  "Elementary (A2)",
  "Intermediate (B1)",
  "Upper Intermediate (B2)",
];

const EXERCISE_AUDIENCES: ExerciseAudience[] = ["Children", "Adolescents", "Adults"];

const DIFF: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  "Beginner (A1)": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-400" },
  "Elementary (A2)": { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", dot: "bg-sky-400" },
  "Intermediate (B1)": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-400" },
  "Upper Intermediate (B2)": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", dot: "bg-rose-400" },
};

const AUDIENCE_BACKGROUNDS: Record<ExerciseAudience, string> = {
  Children: childrenBg,
  Adolescents: adolescentBg,
  Adults: adultBg,
};

const DIFFICULTY_BACKGROUNDS: Record<string, string> = {
  "Beginner (A1)": a1Bg,
  "Elementary (A2)": a2Bg,
  "Intermediate (B1)": b1Bg,
  "Upper Intermediate (B2)": b2Bg,
};

const DIFFICULTY_GRADIENTS: Record<string, string> = {
  "Beginner (A1)": "from-emerald-900/90 via-emerald-700/50",
  "Elementary (A2)": "from-sky-900/90 via-sky-700/50",
  "Intermediate (B1)": "from-amber-900/90 via-amber-700/50",
  "Upper Intermediate (B2)": "from-rose-900/90 via-rose-700/50",
};

const AUDIENCE_META: Record<ExerciseAudience, { subtitle: string; subtitleClass: string; dot: string }> = {
  Children: { subtitle: "Fun & playful", subtitleClass: "text-orange-300", dot: "bg-orange-400" },
  Adolescents: { subtitle: "Engaging & modern", subtitleClass: "text-sky-300", dot: "bg-blue-500" },
  Adults: { subtitle: "Practical & focused", subtitleClass: "text-amber-200", dot: "bg-slate-400" },
};

const LAUNCH_BTN =
  "w-full py-4 rounded-full font-semibold text-sm text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md shadow-blue-900/10 transition-all active:scale-95 flex items-center justify-center gap-2";
const LAUNCH_BTN_LIGHT =
  "w-full py-4 rounded-full font-semibold text-sm bg-white text-slate-900 hover:bg-orange-50 shadow-md transition-all active:scale-95 flex items-center justify-center gap-2";

function SectionHeader({
  badge,
  title,
  accent,
  description,
}: {
  badge: string;
  title: string;
  accent?: string;
  description?: string;
}) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-widest mb-5">
        <Sparkles size={14} />
        {badge}
      </div>
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
        {title} {accent && <span className="text-blue-700">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-gray-600 text-lg leading-relaxed">{description}</p>
      )}
      <div className="mt-6 flex justify-center gap-2">
        <span className="w-10 h-1 rounded-full bg-blue-700" />
        <span className="w-10 h-1 rounded-full bg-gray-200" />
        <span className="w-10 h-1 rounded-full bg-red-600" />
      </div>
    </div>
  );
}

function PageNav({
  page,
  total,
  onPrev,
  onNext,
}: {
  page: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  if (total <= 1) return null;
  return (
    <div className="flex gap-3">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={onPrev}
        className="w-12 h-12 rounded-full border border-slate-200 bg-white disabled:opacity-30 hover:bg-slate-50 transition-colors flex items-center justify-center shadow-sm"
      >
        <ChevronLeft size={22} className="text-slate-600" />
      </button>
      <button
        type="button"
        aria-label="Next page"
        disabled={page === total}
        onClick={onNext}
        className="w-12 h-12 rounded-full border border-slate-200 bg-white disabled:opacity-30 hover:bg-slate-50 transition-colors flex items-center justify-center shadow-sm"
      >
        <ChevronRight size={22} className="text-slate-600" />
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// NORMALISATION HELPERS
// ─────────────────────────────────────────────
const isDifficultyLevel = (s: string): s is DifficultyLevel =>
  (DIFFICULTIES as string[]).includes(s);

const normalizeDifficulty = (s?: string): DifficultyLevel => {
  const raw = (s || "").trim();
  if (isDifficultyLevel(raw)) return raw;

  const v = raw.toLowerCase();
  if (v.includes("b2") || v.includes("upper")) return "Upper Intermediate (B2)";
  if (v.includes("b1") || v.includes("intermediate") || v.includes("intermédiaire")) return "Intermediate (B1)";
  if (v.includes("a2") || v.includes("elementary") || v.includes("élémentaire")) return "Elementary (A2)";
  if (v.includes("a1") || v.includes("beginner") || v.includes("débutant") || v.includes("debutant")) return "Beginner (A1)";
  if (v === "1") return "Beginner (A1)";
  if (v === "2") return "Elementary (A2)";
  if (v === "3") return "Intermediate (B1)";
  if (v === "4") return "Upper Intermediate (B2)";
  if (v.startsWith("adv")) return "Upper Intermediate (B2)";
  return "Beginner (A1)";
};

const normalizeExerciseAudience = (s?: string): ExerciseAudience => {
  const v = (s || "").toLowerCase().trim();
  if (v === "children" || v === "child") return "Children";
  if (v === "adolescents" || v === "adolescent") return "Adolescents";
  if (v === "adults" || v === "adult") return "Adults";
  if (v.includes("child") || v.includes("kid") || v.includes("enfant") || v.includes("junior") || v.includes("student") || v.includes("élève")) return "Children";
  if (v.includes("adolescent") || v.includes("teen") || v.includes("youth")) return "Adolescents";
  if (v.includes("adult") || v.includes("adulte") || v.includes("teacher") || v.includes("professeur")) return "Adults";
  if (v === "1") return "Children";
  if (v === "2") return "Adolescents";
  if (v === "3") return "Adults";
  return "Children";
};

const normalizeResourceCategory = (s?: string): ResourceCategory => {
  const v = (s || "").toLowerCase().trim();
  if (v === "adolescents" || v === "adolescent" || v.includes("teen") || v.includes("youth")) return "Adolescents";
  if (v === "adults" || v === "adult" || v.includes("adult") || v.includes("teacher") || v.includes("professeur")) return "Adults";
  return "Adults";
};

const resourceMatchesAudience = (category: ResourceCategory, audience: ExerciseAudience | null): boolean => {
  if (!audience) return true;
  if (audience === "Children") return false;
  return category === audience;
};

const getQType = (q: AnyQuestion) => (q as any).type || "mcq";

function ExTypeIcon({ type }: { type: string }) {
  const t = type?.toLowerCase();
  if (t === "true_false") return <ToggleLeft size={32} />;
  if (t === "matching") return <Link2 size={32} />;
  if (t === "sequencing" || t === "ordering") return <ListOrdered size={32} />;
  if (t === "gap_filling" || t === "fill_in_blank" || t === "short_answer" || t === "essay") return <AlignLeft size={32} />;
  return <Book size={32} />;
}

function EmptyState({ icon, msg }: { icon: React.ReactNode; msg: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-4">{icon}</div>
      <p className="text-slate-500 text-sm max-w-sm leading-relaxed">{msg}</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCORING
// ─────────────────────────────────────────────
type ChoiceMap = Record<number, number[]>;
type MatchMap = Record<number, Record<string, string>>;
type SeqMap = Record<number, string[]>;
type TextMap = Record<number, string>;
type FibMap = Record<number, string[]>;

function calculateQuestionScore(
  q: AnyQuestion, idx: number,
  choice: ChoiceMap, match: MatchMap, seq: SeqMap, text: TextMap, fib: FibMap
): { earned: number; max: number } {
  const t = getQType(q);
  if (t === "essay") return { earned: 0, max: 0 };
  if (t === "mcq" || t === "true_false") {
    const correct = (q as MCQQuestion).correctAnswer;
    const user = choice[idx] || [];
    const isExact = user.length === correct.length && user.every(v => correct.includes(v));
    return { earned: isExact ? 1 : 0, max: 1 };
  }
  if (t === "gap_filling") {
    const correct = (text[idx] || "").trim().toLowerCase() === (q as GapFillingQuestion).correctAnswer.trim().toLowerCase();
    return { earned: correct ? 1 : 0, max: 1 };
  }
  if (t === "short_answer") {
    const correct = (text[idx] || "").trim().toLowerCase() === (q as ShortAnswerQuestion).correctAnswer.trim().toLowerCase();
    return { earned: correct ? 1 : 0, max: 1 };
  }
  if (t === "sequencing" || t === "ordering") {
    const sq = q as SequencingQuestion;
    const correctAnswer = sq.correctAnswer;
    const given = seq[idx] || sq.sequence || [...correctAnswer];
    const totalItems = correctAnswer.length;
    if (totalItems === 0) return { earned: 0, max: 0 };
    let correctCount = 0;
    for (let i = 0; i < totalItems; i++) {
      if (given[i] === correctAnswer[i]) correctCount++;
    }
    return { earned: correctCount, max: totalItems };
  }
  if (t === "matching") {
    const mq = q as MatchingQuestion;
    const given = match[idx] || {};
    const totalPairs = mq.pairs.length;
    if (totalPairs === 0) return { earned: 0, max: 0 };
    let correctCount = 0;
    mq.pairs.forEach(p => { if (given[p.left] === p.right) correctCount++; });
    return { earned: correctCount, max: totalPairs };
  }
  if (t === "fill_in_blank") {
    const fq = q as FillInBlankQuestion;
    const given = fib[idx] || [];
    const totalBlanks = fq.blanks.length;
    if (totalBlanks === 0) return { earned: 0, max: 0 };
    let correctCount = 0;
    fq.blanks.forEach((b, i) => {
      if ((given[i] || "").trim().toLowerCase() === b.trim().toLowerCase()) correctCount++;
    });
    return { earned: correctCount, max: totalBlanks };
  }
  return { earned: 0, max: 0 };
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────
function Activities() {
  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;
  const [exercisesList, setExercisesList] = useState<Exercise[]>([]);
  const [podcastsMap, setPodcastsMap] = useState<Record<string, PodcastMedia>>({});
  const [heroData, setHeroData] = useState<any>(MOCK_HERO);
  const [h5pContents, setH5pContents] = useState<H5PContent[]>([]);

  const [selectedEx, setSelectedEx] = useState<Exercise | null>(null);
  const [selectedH5P, setSelectedH5P] = useState<H5PContent | null>(null);
  const [modalStage, setModalStage] = useState<"info" | "test" | "result">("info");
  const [loading, setLoading] = useState(true);
  const [exerciseLoading, setExerciseLoading] = useState(false);

  const [currentView, setCurrentView] = useState<"main" | "difficulty" | "exercises">("main");
  const [selectedAudience, setSelectedAudience] = useState<ExerciseAudience | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | null>(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [mcqPage, setMcqPage] = useState(1);
  const [h5pPage, setH5pPage] = useState(1);
  const [testPage, setTestPage] = useState(0);

  const [choiceAnswers, setChoiceAnswers] = useState<ChoiceMap>({});
  const [matchAnswers, setMatchAnswers] = useState<MatchMap>({});
  const [seqAnswers, setSeqAnswers] = useState<SeqMap>({});
  const [textAnswers, setTextAnswers] = useState<TextMap>({});
  const [fibAnswers, setFibAnswers] = useState<FibMap>({});

  const modalScrollRef = useRef<HTMLDivElement>(null);
  const exercisesTopRef = useRef<HTMLDivElement>(null);
  const ITEMS_PP = 6;
  const Q_PP = 3;

  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const podMedia = selectedEx?.podcastId ? podcastsMap[String(selectedEx.podcastId)] : null;

  const [h5pIframeLoading, setH5pIframeLoading] = useState(true);

  const getCardBackground = (url?: string | null) => {
    if (!url) return null;
    return url.startsWith("http") ? url : `${CLIENT_KEY}${url}`;
  };

  useEffect(() => {
    if (selectedH5P) setH5pIframeLoading(true);
  }, [selectedH5P]);

  useEffect(() => {
    if (modalStage === "result" && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setAudioPlaying(false);
    }
  }, [modalStage]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [selectedEx]);

  useEffect(() => {
    document.body.style.overflow = selectedEx || selectedH5P ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedEx, selectedH5P]);
  useEffect(() => {
    modalScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [modalStage, selectedEx, testPage]);

  // ─── DATA FETCH ────────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      try {
        const [heroRes, exRes, h5pRes, podRes] = await Promise.all([
          fetch(`${CLIENT_KEY}/api/galleries`),
          fetch(`${CLIENT_KEY}/api/exercises`),
          fetch(`${CLIENT_KEY}/api/exercise-resources`),
          fetch(`${CLIENT_KEY}/api/podcasts`),
        ]);
        const [heroJson, exJson, h5pJson, podJson] = await Promise.all([
          heroRes.json(), exRes.json(), h5pRes.json(), podRes.json(),
        ]);

        // ── DEBUG: log raw API shape so you can see exactly what comes back
        console.group("🔍 Activities API Debug");
        console.log("Raw exercises response:", exJson);
        const rawExList = exJson.data || exJson;
        console.log("Exercise count:", rawExList.length);
        if (rawExList.length > 0) {
          console.log("First exercise sample:", rawExList[0]);
          const firstData = rawExList[0].attributes || rawExList[0];
          console.log("First exercise fields — audience:", firstData.audience, "| difficulty:", firstData.difficultyLevel || firstData.difficulty);
        }
        console.groupEnd();

        // ── PODCASTS MAP
        const pMap: Record<string, PodcastMedia> = {};
        (podJson.data || podJson).forEach((p: any) => {
          const a = p.attributes || p;
          const url = a.audioUrl || a.videoUrl || a.mediaUrl || a.url || "";
          pMap[String(p.id)] = {
            id: p.id,
            mediaUrl: url,
            mediaType: a.mediaType || (isVideoUrl(url) ? "video" : "audio"),
          };
        });
        setPodcastsMap(pMap);

        // ── EXERCISES
        const tempEx: Exercise[] = [];
        rawExList.forEach((item: any) => {
          const data = item.attributes || item;
          const cs = typeof data.content === "string" ? data.content : JSON.stringify(data.content);
          let parsed: AnyQuestion[] = [];
          let isEmbed = false;

          if (!cs) return;

          if (isEmbedContent(cs)) {
            isEmbed = true;
            parsed = [];
          } else {
            try { parsed = JSON.parse(cs); } catch { parsed = []; }
            if (!Array.isArray(parsed)) parsed = [];
          }

          const normalised = parsed.map((q: any) => {
            const t = q.type || "mcq";
            if (t === "mcq" || t === "true_false") {
              let ca = q.correctAnswer;
              ca = Array.isArray(ca) ? ca.map(Number) : [Number(ca)];
              if (!q.type && ca[0] >= 1) ca = [ca[0] - 1]; // legacy 1-based fix
              return { ...q, correctAnswer: ca };
            }
            return q;
          });

          const aud = normalizeExerciseAudience(data.audience);
          const diff = normalizeDifficulty(data.difficultyLevel || data.difficulty);

          tempEx.push({
            id: item.id,
            title: data.title || "",
            description: data.description || "",
            exerciseType: data.exerciseType || "mcq",
            difficulty: diff,
            audience: aud,
            mediaUrl: data.exerciseImage || data.mediaUrl,
            podcastId: data.podcast?.data?.id ?? data.podcast_id ?? data.podcastId ?? null,
            publishedAt: data.publishedAt,
            content: normalised,
            isEmbed,
          });
        });

        console.table(tempEx.map(e => ({ id: e.id, title: e.title, audience: e.audience, difficulty: e.difficulty })));
        setExercisesList(tempEx);

        // ── H5P
        const tempH5P: H5PContent[] = [];
        const h5pData = h5pJson.data || h5pJson;

        h5pData.forEach((item: any) => {
          const data = item.attributes || item;
          const embedCode = data.embedCode || data.content || data.html || "";
          const embedUrl = extractIframeUrl(embedCode);
          if (!embedUrl) return;

          tempH5P.push({
            id: item.id,
            title: data.title || "Interactive Exercise",
            description: data.description || "",
            embedUrl,
            difficulty: normalizeDifficulty(data.difficulty || data.level || data.difficultyLevel),
            category: normalizeResourceCategory(data.category || data.audience),
            embedImage: data.embedImage || null,
          });
        });

        setH5pContents(tempH5P);

        // ── HERO
        const ha = heroJson.data || heroJson;
        const hm = ha.find((i: any) => (i.attributes?.subPurpose || i.subPurpose) === "Activities");
        if (hm) setHeroData(hm.attributes || hm);
      } catch (err) {
        console.warn("API Error – using fallback UI", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [CLIENT_KEY]);

  useEffect(() => {
    if (currentView === "exercises" && exercisesTopRef.current) {
      setTimeout(() => {
        exercisesTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [currentView, selectedDifficulty]);

  // ─── FILTERS ───────────────────────────────────────────────────────────────
  // FIX: when searching, ignore audience/difficulty filters entirely so all
  // exercises show up across every category.
  const filteredEx = useMemo(() => {
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      return exercisesList.filter(
        ex => ex.title?.toLowerCase().includes(q) || ex.description?.toLowerCase().includes(q)
      );
    }
    return exercisesList.filter(ex =>
      (selectedAudience ? ex.audience === selectedAudience : true) &&
      (selectedDifficulty ? ex.difficulty === selectedDifficulty : true)
    );
  }, [exercisesList, searchQuery, selectedAudience, selectedDifficulty]);

  // FIX: H5P filtered correctly — audience always applied, difficulty only
  // when we're in the exercises view (selectedDifficulty is set).
  const filteredH5P = useMemo(() => {
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      return h5pContents.filter(h =>
        h.title?.toLowerCase().includes(q) ||
        h.description?.toLowerCase().includes(q)
      );
    }
    return h5pContents.filter(h =>
      resourceMatchesAudience(h.category, selectedAudience) &&
      (selectedDifficulty ? h.difficulty === selectedDifficulty : true)
    );
  }, [h5pContents, searchQuery, selectedAudience, selectedDifficulty]);

  const currentEx = filteredEx.slice((mcqPage - 1) * ITEMS_PP, mcqPage * ITEMS_PP);
  const currentH5P = filteredH5P.slice((h5pPage - 1) * ITEMS_PP, h5pPage * ITEMS_PP);
  const totalMcqPg = Math.ceil(filteredEx.length / ITEMS_PP);
  const totalH5pPg = Math.ceil(filteredH5P.length / ITEMS_PP);

  const { totalScore, maxScore } = useMemo(() => {
    if (!selectedEx || modalStage !== "result") return { totalScore: 0, maxScore: 0 };
    let totalEarned = 0;
    let totalMax = 0;
    selectedEx.content.forEach((q, i) => {
      const result = calculateQuestionScore(q, i, choiceAnswers, matchAnswers, seqAnswers, textAnswers, fibAnswers);
      totalEarned += result.earned;
      totalMax += result.max;
    });
    return { totalScore: totalEarned, maxScore: totalMax };
  }, [selectedEx, modalStage, choiceAnswers, matchAnswers, seqAnswers, textAnswers, fibAnswers]);

  const resetModal = (ex: Exercise) => {
    setExerciseLoading(true);
    setSelectedEx(ex);
    setModalStage("info");
    setChoiceAnswers({});
    setMatchAnswers({});
    setSeqAnswers({});
    setTextAnswers({});
    setFibAnswers({});
    setTestPage(0);
    setTimeout(() => setExerciseLoading(false), 400);
  };

  const handleAudienceSelect = (audience: ExerciseAudience) => {
    setSelectedAudience(audience);
    setCurrentView("difficulty");
    setSelectedDifficulty(null);
    setMcqPage(1);
    setH5pPage(1);
  };

  const handleDifficultySelect = (difficulty: DifficultyLevel) => {
    setSelectedDifficulty(difficulty);
    setCurrentView("exercises");
    setMcqPage(1);
    setH5pPage(1);
  };

  const handleBackToMain = () => {
    setCurrentView("main");
    setSelectedAudience(null);
    setSelectedDifficulty(null);
    setSearchQuery("");
  };

  const handleBackToDifficulty = () => {
    setCurrentView("difficulty");
    setSelectedDifficulty(null);
  };

  const pageQs = selectedEx ? selectedEx.content.slice(testPage * Q_PP, (testPage + 1) * Q_PP) : [];
  const totalPgs = selectedEx ? Math.ceil(selectedEx.content.length / Q_PP) : 1;
  const isLastPg = selectedEx ? (testPage + 1) * Q_PP >= selectedEx.content.length : false;

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-950 gap-4">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-blue-500 border-r-red-500 animate-spin" />
      </div>
      <p className="text-white/40 text-sm font-medium tracking-[0.25em] uppercase">Loading exercises</p>
    </div>
  );

  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen w-full overflow-y-auto">

      {/* HERO */}
      <div className="home-hero relative w-full h-dvh min-h-[600px] overflow-hidden bg-slate-950">
        <img
          src={heroData?.mediaUrl || MOCK_HERO.mediaUrl}
          alt={heroData?.title || MOCK_HERO.title}
          className="home-hero__image absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />

        <div className="absolute inset-0 flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-16 lg:px-24 z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest">
                <Sparkles size={12} className="text-orange-400" />
                À toi le micro, Naija
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.05] tracking-tight">
              {heroData?.title || MOCK_HERO.title}
            </h1>
            <p className="text-white/75 mt-5 max-w-2xl text-base md:text-lg leading-relaxed font-light">
              {heroData?.description || MOCK_HERO.description}
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-16 px-6 max-w-7xl mx-auto" ref={exercisesTopRef}>

        {/* GLOBAL SEARCH */}
        <div className="mb-10 md:mb-12">
          <div className="bg-white p-2 rounded-full shadow-lg shadow-slate-900/5 border border-slate-100 max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search all exercises and activities..."
                className="w-full pl-14 pr-6 py-4 rounded-full bg-slate-50 outline-none text-base text-slate-700 placeholder:text-slate-400"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); }}
              />
            </div>
          </div>
        </div>


        {/* ── SEARCH RESULTS ── */}
        {searchQuery.trim().length > 0 && (
          <div className="mb-20">
            <SectionHeader
              badge="Search"
              title="Results"
              description={`${filteredEx.length + filteredH5P.length} result${filteredEx.length + filteredH5P.length !== 1 ? "s" : ""} found`}
            />

            {filteredEx.length === 0 && filteredH5P.length === 0 ? (
              <EmptyState icon={<Book size={32} className="text-gray-300" />} msg="No exercises or interactive modules match your search." />
            ) : (
              <>
                {/* Exercises */}
                {filteredEx.length > 0 && (
                  <div className="mb-16">
                    <h3 className="text-xl font-black text-slate-800 mb-6">Language Exercises ({filteredEx.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredEx.map(ex => {
                        const dc = DIFF[ex.difficulty] || DIFF["Beginner (A1)"];
                        return (
                          <div key={ex.id} className="group bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col">
                            <div className="flex justify-between items-start mb-5">
                              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                                {ex.podcastId ? <Volume2 size={22} /> : <ExTypeIcon type={ex.exerciseType} />}
                              </div>
                              <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-full border ${dc.bg} ${dc.text} ${dc.border}`}>{ex.exerciseType.replace(/_/g, " ")}</span>
                            </div>
                            <h3 className="text-lg font-serif font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">{ex.title}</h3>
                            <p className="text-slate-500 text-sm line-clamp-3 mb-6 leading-relaxed">{ex.description}</p>
                            <div className="mt-auto">
                              <div className="flex items-center justify-between pt-4 border-t border-slate-100 mb-5">
                                <span className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider ${dc.text}`}><span className={`w-2 h-2 rounded-full ${dc.dot}`} />{ex.difficulty}</span>
                                <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider"><Layers size={12} />{ex.audience}</span>
                              </div>
                              <button type="button" onClick={() => resetModal(ex)} className={LAUNCH_BTN}>
                                {ex.podcastId ? "Listen & Solve" : "Launch Exercise"} <ArrowRight size={16} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* H5P Interactive Modules */}
                {filteredH5P.length > 0 && (
                  <div>
                    <h3 className="text-xl font-black text-slate-800 mb-6">Interactive Modules ({filteredH5P.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredH5P.map(h5p => {
                        const dc = DIFF[h5p.difficulty] || DIFF["Beginner (A1)"];
                        const bgImage = getCardBackground(h5p.embedImage);
                        return (
                          <div key={h5p.id} className="group relative bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col min-h-[300px]" onClick={() => setSelectedH5P(h5p)}>
                            {bgImage ? (
                              <>
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${bgImage})` }} />
                                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/50 to-black/20 group-hover:from-black/90 transition-all duration-300" />
                              </>
                            ) : (
                              <div className="absolute inset-0 bg-linear-to-br from-purple-50 to-purple-100" />
                            )}
                            <div className="relative z-10 p-8 flex flex-col h-full">
                              <div className="flex justify-between items-start mb-6">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner transition-all ${bgImage ? "bg-white/20 backdrop-blur-md text-white group-hover:bg-white/30" : "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white"}`}>
                                  <PlayCircle size={28} />
                                </div>
                                <span className={`text-xs font-black uppercase px-3 py-1.5 rounded-xl border ${bgImage ? "bg-white/20 backdrop-blur-md text-white border-white/30" : `${dc.bg} ${dc.text} ${dc.border}`}`}>Interactive</span>
                              </div>
                              <h3 className={`text-xl font-black mb-3 transition-colors tracking-tight ${bgImage ? "text-white group-hover:text-purple-200" : "text-slate-800 group-hover:text-purple-600"}`}>{h5p.title}</h3>
                              <p className={`text-sm line-clamp-2 mb-6 leading-relaxed font-medium ${bgImage ? "text-white/80" : "text-gray-500"}`}>{h5p.description}</p>
                              <div className={`mt-auto flex items-center gap-3 text-xs font-black uppercase tracking-widest pt-6 border-t ${bgImage ? "border-white/20" : "border-gray-50"}`}>
                                <span className={`w-2 h-2 rounded-full ${bgImage ? "bg-white" : dc.dot}`} />
                                <span className={bgImage ? "text-white" : dc.text}>{h5p.difficulty}</span>
                                <span className={bgImage ? "text-white/50" : "text-gray-300"}>·</span>
                                <span className={bgImage ? "text-white/70" : "text-gray-400"}>{h5p.category}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            VIEW 1: MAIN — Audience selection
        ════════════════════════════════════════════════════════ */}
        {!searchQuery.trim() && currentView === "main" && (
          <div>
            <SectionHeader
              badge="Get started"
              title="Select"
              accent="Audience"
              description="Choose your category to begin exploring exercises and interactive modules."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
              {EXERCISE_AUDIENCES.map((audience) => {
                const meta = AUDIENCE_META[audience];
                const subtitles: Record<ExerciseAudience, string> = {
                  Children: "Fun exercises designed for young learners",
                  Adolescents: "Exercises tailored for teens & youth",
                  Adults: "Advanced exercises for adult learners",
                };
                const count =
                  exercisesList.filter((e) => e.audience === audience).length +
                  h5pContents.filter((h) => resourceMatchesAudience(h.category, audience)).length;
                return (
                  <button
                    key={audience}
                    type="button"
                    onClick={() => handleAudienceSelect(audience)}
                    className="group relative min-h-[320px] rounded-2xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <img
                      src={AUDIENCE_BACKGROUNDS[audience]}
                      alt={audience}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/55 to-slate-900/20" />
                    <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-7">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-bold tracking-[0.2em] uppercase ${meta.subtitleClass}`}>
                          {meta.subtitle}
                        </span>
                        <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-white mb-2">{audience}</h3>
                      <p className="text-white/75 text-sm leading-relaxed">{subtitles[audience]}</p>
                      {count > 0 && (
                        <p className="text-white/50 text-xs font-semibold mt-2">
                          {count} exercise{count !== 1 ? "s" : ""}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        Get started
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            VIEW 2: DIFFICULTY SELECTION
        ════════════════════════════════════════════════════════ */}
        {!searchQuery.trim() && currentView === "difficulty" && selectedAudience && (
          <div className="space-y-10">
            <button
              type="button"
              onClick={handleBackToMain}
              className="inline-flex items-center gap-3 text-slate-500 hover:text-slate-900 font-semibold text-sm transition-colors group"
            >
              <span className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-slate-50 shadow-sm">
                <ArrowLeft size={18} />
              </span>
              Back to categories
            </button>

            <SectionHeader
              badge={selectedAudience}
              title="Select"
              accent="Level"
              description="Choose a CEFR difficulty level to browse exercises."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {DIFFICULTIES.map((difficulty) => {
                const bgImage = DIFFICULTY_BACKGROUNDS[difficulty];
                const gradient = DIFFICULTY_GRADIENTS[difficulty];
                const dc = DIFF[difficulty];
                const count = exercisesList.filter(e => e.audience === selectedAudience && e.difficulty === difficulty).length;
                const h5pCount = h5pContents.filter(
                  h => resourceMatchesAudience(h.category, selectedAudience) && h.difficulty === difficulty
                ).length;
                const total = count + h5pCount;

                const descriptions: Record<string, string> = {
                  "Beginner (A1)": "Start from the very basics",
                  "Elementary (A2)": "Build everyday vocabulary & phrases",
                  "Intermediate (B1)": "Express yourself with confidence",
                  "Upper Intermediate (B2)": "Master complex language skills",
                };

                return (
                  <button
                    key={difficulty}
                    type="button"
                    onClick={() => handleDifficultySelect(difficulty)}
                    className="group relative min-h-[260px] rounded-2xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <img
                      src={bgImage}
                      alt={difficulty}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className={`absolute inset-0 bg-linear-to-t ${gradient} to-slate-950/30`} />
                    <div className="relative z-10 h-full flex flex-col justify-end p-6">
                      <span className={`self-start text-[10px] font-bold uppercase px-3 py-1 rounded-full mb-2 ${dc.bg} ${dc.text} border ${dc.border}`}>
                        {difficulty.match(/\((.*?)\)/)?.[1]}
                      </span>
                      <h3 className="text-xl font-serif font-bold text-white mb-1 leading-tight">
                        {difficulty.replace(/\s*\(.*?\)/, "")}
                      </h3>
                      <p className="text-white/75 text-xs leading-relaxed mb-1">{descriptions[difficulty]}</p>
                      {total > 0 && (
                        <p className="text-white/50 text-xs font-semibold mb-2">
                          {total} item{total !== 1 ? "s" : ""}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            VIEW 3: EXERCISES LIST
            FIX: H5P section moved OUTSIDE the "Language Exercises"
            div and placed as a sibling section BELOW it.
        ════════════════════════════════════════════════════════ */}
        {!searchQuery.trim() && currentView === "exercises" && selectedAudience && selectedDifficulty && (
          <div className="space-y-12">
            <div className="flex flex-col gap-6">
              <button
                type="button"
                onClick={handleBackToDifficulty}
                className="inline-flex items-center gap-3 text-slate-500 hover:text-slate-900 font-semibold text-sm transition-colors group w-fit"
              >
                <span className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-slate-50 shadow-sm">
                  <ArrowLeft size={18} />
                </span>
                Back to difficulty
              </button>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span className="px-3 py-1 rounded-full bg-white border border-slate-100">{selectedAudience}</span>
                <ChevronRight size={14} />
                <span className="px-3 py-1 rounded-full bg-white border border-slate-100">{selectedDifficulty}</span>
                <ChevronRight size={14} />
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">Exercises</span>
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Language Exercises</h2>
                  <p className="text-slate-500 text-sm">
                    {filteredEx.length} exercise{filteredEx.length !== 1 ? "s" : ""} available
                  </p>
                </div>
                <PageNav
                  page={mcqPage}
                  total={totalMcqPg}
                  onPrev={() => setMcqPage((p) => p - 1)}
                  onNext={() => setMcqPage((p) => p + 1)}
                />
              </div>

              {currentEx.length === 0 ? (
                <EmptyState icon={<Book size={32} className="text-gray-300" />} msg="No exercises found for this category." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentEx.map(ex => {
                    const dc = DIFF[ex.difficulty] || DIFF["Beginner (A1)"];
                    const bgImage = getCardBackground(ex.mediaUrl);
                    return (
                      <div key={ex.id} className="group relative bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col min-h-[320px]">
                        {bgImage ? (
                          <>
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${bgImage})` }} />
                            <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/50 to-black/20 group-hover:from-black/90 transition-all duration-300" />
                          </>
                        ) : (
                          <div className="absolute inset-0 bg-linear-to-br from-slate-50 to-slate-100" />
                        )}
                        <div className="relative z-10 p-8 flex flex-col h-full">
                          <div className="flex justify-between items-start mb-6">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner transition-all ${bgImage ? "bg-white/20 backdrop-blur-md text-white group-hover:bg-white/30" : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"}`}>
                              {ex.podcastId ? <Volume2 size={28} /> : <ExTypeIcon type={ex.exerciseType} />}
                            </div>
                            <span className={`text-xs font-black uppercase px-3 py-1.5 rounded-xl border ${bgImage ? "bg-white/20 backdrop-blur-md text-white border-white/30" : `${dc.bg} ${dc.text} ${dc.border}`}`}>{ex.exerciseType.replace(/_/g, " ")}</span>
                          </div>
                          <h3 className={`text-xl font-black mb-3 transition-colors tracking-tight ${bgImage ? "text-white group-hover:text-blue-200" : "text-slate-800 group-hover:text-blue-600"}`}>{ex.title}</h3>
                          <p className={`text-sm line-clamp-3 mb-8 leading-relaxed font-medium ${bgImage ? "text-white/80" : "text-gray-500"}`}>{ex.description}</p>
                          <div className="mt-auto">
                            <div className={`flex items-center justify-between pt-6 border-t mb-6 ${bgImage ? "border-white/20" : "border-gray-50"}`}>
                              <span className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${bgImage ? "text-white" : dc.text}`}>
                                <span className={`w-2 h-2 rounded-full ${bgImage ? "bg-white" : dc.dot}`} />{ex.difficulty}
                              </span>
                              <span className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${bgImage ? "text-white/70" : "text-gray-400"}`}>
                                <Layers size={14} />{ex.audience}
                              </span>
                            </div>
                            <button type="button" onClick={() => resetModal(ex)} className={bgImage ? LAUNCH_BTN_LIGHT : LAUNCH_BTN}>
                              {ex.podcastId ? "Listen & Solve" : "Launch Exercise"} <ArrowRight size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ── VIDEO BASED INTERACTIVE EXERCISES (H5P) ──
                FIX: This is now a SIBLING section, not nested inside
                the "Language Exercises" div above. */}
            <div className="pt-10 border-t border-slate-200">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Interactive Modules</h2>
                  <p className="text-slate-500 text-sm">
                    {selectedAudience} · {filteredH5P.length} video-based item{filteredH5P.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <PageNav
                  page={h5pPage}
                  total={totalH5pPg}
                  onPrev={() => setH5pPage((p) => p - 1)}
                  onNext={() => setH5pPage((p) => p + 1)}
                />
              </div>

              {filteredH5P.length === 0 ? (
                <EmptyState icon={<PlayCircle size={32} className="text-gray-300" />} msg="No interactive modules available for this category." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentH5P.map(h5p => {
                    const dc = DIFF[h5p.difficulty] || DIFF["Beginner (A1)"];
                    const bgImage = getCardBackground(h5p.embedImage);
                    return (
                      <div key={h5p.id} className="group relative bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col min-h-[300px]" onClick={() => setSelectedH5P(h5p)}>
                        {bgImage ? (
                          <>
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${bgImage})` }} />
                            <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/50 to-black/20 group-hover:from-black/90 transition-all duration-300" />
                          </>
                        ) : (
                          <div className="absolute inset-0 bg-linear-to-br from-purple-50 to-purple-100" />
                        )}
                        <div className="relative z-10 p-8 flex flex-col h-full">
                          <div className="flex justify-between items-start mb-6">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner transition-all ${bgImage ? "bg-white/20 backdrop-blur-md text-white group-hover:bg-white/30" : "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white"}`}>
                              <PlayCircle size={28} />
                            </div>
                            <span className={`text-xs font-black uppercase px-3 py-1.5 rounded-xl border ${bgImage ? "bg-white/20 backdrop-blur-md text-white border-white/30" : `${dc.bg} ${dc.text} ${dc.border}`}`}>Interactive</span>
                          </div>
                          <h3 className={`text-xl font-black mb-3 transition-colors tracking-tight ${bgImage ? "text-white group-hover:text-purple-200" : "text-slate-800 group-hover:text-purple-600"}`}>{h5p.title}</h3>
                          <p className={`text-sm line-clamp-2 mb-6 leading-relaxed font-medium ${bgImage ? "text-white/80" : "text-gray-500"}`}>{h5p.description}</p>
                          <div className={`mt-auto flex items-center gap-3 text-xs font-black uppercase tracking-widest pt-6 border-t ${bgImage ? "border-white/20" : "border-gray-50"}`}>
                            <span className={`w-2 h-2 rounded-full ${bgImage ? "bg-white" : dc.dot}`} />
                            <span className={bgImage ? "text-white" : dc.text}>{h5p.difficulty}</span>
                            <span className={bgImage ? "text-white/50" : "text-gray-300"}>·</span>
                            <span className={bgImage ? "text-white/70" : "text-gray-400"}>{h5p.category}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ══════════════════════════════════════
          EXERCISE MODAL
      ══════════════════════════════════════ */}
      {selectedEx && (
        <div className="fixed inset-0 z-999 bg-slate-900/90 backdrop-blur-xl flex justify-center items-center p-4 mt-5">
          <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            {exerciseLoading && (
              <div className="absolute inset-0 z-60 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center rounded-3xl">
                <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
                <p className="font-black uppercase tracking-widest text-slate-400">Loading Exercise...</p>
              </div>
            )}
            <button aria-label="Close" onClick={() => setSelectedEx(null)} className="absolute top-6 right-6 z-50 w-12 h-12 bg-slate-100 rounded-full hover:bg-red-50 hover:text-red-500 transition-all flex items-center justify-center shadow-sm"><X size={20} /></button>

            <div ref={modalScrollRef} className="overflow-y-auto flex-1 p-10 md:p-14 custom-scrollbar">

              {/* INFO */}
              {modalStage === "info" && (
                <div className="text-center py-6 max-h-[65vh] overflow-y-auto px-2">
                  <div className="w-28 h-28 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                    {podMedia ? (isVideoUrl(podMedia.mediaUrl) ? <Video size={52} /> : <Volume2 size={52} />) : <ExTypeIcon type={selectedEx.exerciseType} />}
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">{selectedEx.title}</h2>
                  <p className="text-slate-500 text-lg max-w-xl mx-auto mb-6 leading-relaxed font-medium">{selectedEx.description}</p>
                  <div className="flex items-center justify-center gap-6 mb-14 text-xs font-black uppercase tracking-widest text-gray-400">
                    <span>{selectedEx.content.length} question{selectedEx.content.length !== 1 ? "s" : ""}</span>
                    <span>·</span><span>{selectedEx.difficulty}</span>
                    <span>·</span><span>{selectedEx.exerciseType.replace(/_/g, " ")}</span>
                  </div>
                  <button type="button" onClick={() => setModalStage("test")} className="px-10 py-4 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/20 transition-all">
                    Start Exercise
                  </button>
                </div>
              )}

              {/* TEST */}
              {modalStage === "test" && (
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400 shrink-0">Page {testPage + 1} / {totalPgs}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${((testPage + 1) / totalPgs) * 100}%` }} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400 shrink-0">{selectedEx.content.length} Q</span>
                  </div>

                  {podMedia && !isVideoUrl(podMedia.mediaUrl) && (
                    <div className="bg-linear-to-br from-blue-700 to-indigo-800 p-10 rounded-2xl text-white shadow-2xl shadow-blue-200 sticky top-0 z-10">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="p-3 bg-white/20 rounded-2xl">
                          <Volume2 className={audioPlaying ? "animate-pulse" : ""} size={24} />
                        </div>
                        <span className="font-black text-xs uppercase tracking-[0.35em] opacity-90">Audio Context — Continues playing</span>
                      </div>
                      <audio
                        ref={audioRef}
                        controls
                        preload="metadata"
                        className="w-full h-14 accent-white bg-white/10 rounded-2xl p-2"
                        onPlay={() => setAudioPlaying(true)}
                        onPause={() => setAudioPlaying(false)}
                        src={podMedia.mediaUrl}
                      />
                    </div>
                  )}

                  {pageQs.map((q, li) => {
                    const gi = testPage * Q_PP + li;
                    const qt = getQType(q);
                    return (
                      <div key={gi} className="p-8 md:p-10 rounded-2xl bg-gray-50 border border-gray-100">
                        <h4 className="font-black text-lg text-slate-900 mb-7 flex gap-4 items-start">
                          <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center text-xs shrink-0 shadow-md">{gi + 1}</span>
                          <span className="pt-0.5">{q.question}</span>
                        </h4>

                        {(qt === "mcq" || !q.type) && (() => {
                          const mq = q as MCQQuestion;
                          const isMulti = mq.correctAnswer.length > 1;
                          const selected = choiceAnswers[gi] || [];
                          return (
                            <div className="grid gap-3">
                              {mq.options.map((opt, i) => {
                                const isSel = selected.includes(i);
                                return (
                                  <button key={i} onClick={() => setChoiceAnswers(p => {
                                    const prev = p[gi] || [];
                                    return { ...p, [gi]: isMulti ? (isSel ? prev.filter(x => x !== i) : [...prev, i]) : [i] };
                                  })}
                                    className={`p-5 rounded-2xl border-2 text-left font-bold flex items-center gap-4 ${isSel ? "border-blue-600 bg-white shadow" : "border-transparent bg-white hover:border-gray-200"}`}>
                                    <span className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center text-xs font-black ${isSel ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300 text-gray-400"}`}>
                                      {isMulti ? (isSel ? "✓" : "") : String.fromCharCode(65 + i)}
                                    </span>
                                    {opt}
                                  </button>
                                );
                              })}
                              {isMulti && <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Select all that apply</p>}
                            </div>
                          );
                        })()}

                        {qt === "true_false" && (() => {
                          const selected = choiceAnswers[gi] || [];
                          return (
                            <div className="flex gap-4">
                              {(q as TrueFalseQuestion).options.map((opt, i) => {
                                const isSel = selected.includes(i);
                                return (
                                  <button
                                    key={i}
                                    onClick={() => setChoiceAnswers(p => ({ ...p, [gi]: [i] }))} // <-- always array
                                    className={`flex-1 py-5 rounded-2xl border-2 font-black text-sm transition-all ${isSel
                                        ? (i === 0 ? "bg-emerald-600 border-emerald-600 text-white shadow-lg" : "bg-rose-600 border-rose-600 text-white shadow-lg")
                                        : "bg-white border-gray-200 hover:border-gray-300 text-slate-700"
                                      }`}>
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          );
                        })()}

                        {qt === "matching" && (
                          <div className="grid gap-3">
                            {(q as MatchingQuestion).pairs.map((pair, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <span className="flex-1 p-4 bg-white rounded-xl font-bold text-sm text-slate-700 border border-gray-100">{pair.left}</span>
                                <ArrowRight size={14} className="text-gray-300 shrink-0" />
                                <select aria-label="Match answer" className="flex-1 p-4 bg-white rounded-xl font-bold text-sm text-slate-700 border border-gray-200 outline-none focus:border-blue-400"
                                  value={matchAnswers[gi]?.[pair.left] || ""}
                                  onChange={e => setMatchAnswers(p => ({ ...p, [gi]: { ...(p[gi] || {}), [pair.left]: e.target.value } }))}>
                                  <option value="">Select…</option>
                                  {(q as MatchingQuestion).pairs.map((p2, j) => <option key={j} value={p2.right}>{p2.right}</option>)}
                                </select>
                              </div>
                            ))}
                          </div>
                        )}

                        {(qt === "sequencing" || qt === "ordering") && (() => {
                          const sq = q as SequencingQuestion;
                          const cur = seqAnswers[gi] || [...(sq.sequence || sq.items || sq.correctAnswer)];
                          const move = (from: number, to: number) => {
                            const arr = [...cur]; const [item] = arr.splice(from, 1); arr.splice(to, 0, item);
                            setSeqAnswers(p => ({ ...p, [gi]: arr }));
                          };
                          return (
                            <div className="grid gap-2">
                              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Use arrows to reorder</p>
                              {cur.map((item, i) => (
                                <div key={i} className="p-4 bg-white rounded-xl border border-gray-200 flex items-center justify-between font-bold text-sm text-slate-700">
                                  <span className="flex items-center gap-3">
                                    <span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500">{i + 1}</span>{item}
                                  </span>
                                  <div className="flex gap-1">
                                    <button aria-label="Up" disabled={i === 0} onClick={() => move(i, i - 1)} className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-20"><ChevronLeft size={14} /></button>
                                    <button aria-label="Down" disabled={i === cur.length - 1} onClick={() => move(i, i + 1)} className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-20"><ChevronRight size={14} /></button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          );
                        })()}

                        {qt === "gap_filling" && (
                          <input type="text" placeholder="Type your answer…" className="w-full p-5 rounded-2xl bg-white border-2 border-gray-100 font-bold text-sm text-slate-700 outline-none focus:border-blue-400 transition-colors"
                            value={textAnswers[gi] || ""} onChange={e => setTextAnswers(p => ({ ...p, [gi]: e.target.value }))} />
                        )}

                        {qt === "fill_in_blank" && (
                          <div className="grid gap-3">
                            {(q as FillInBlankQuestion).blanks.map((_, bi) => (
                              <div key={bi}>
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1.5 block">Blank {bi + 1}</label>
                                <input type="text" placeholder={`Answer for blank ${bi + 1}…`} className="w-full p-5 rounded-2xl bg-white border-2 border-gray-100 font-bold text-sm text-slate-700 outline-none focus:border-blue-400"
                                  value={(fibAnswers[gi] || [])[bi] || ""}
                                  onChange={e => { const arr = [...(fibAnswers[gi] || [])]; arr[bi] = e.target.value; setFibAnswers(p => ({ ...p, [gi]: arr })); }} />
                              </div>
                            ))}
                          </div>
                        )}

                        {qt === "short_answer" && (
                          <input type="text" placeholder="Your answer…" className="w-full p-5 rounded-2xl bg-white border-2 border-gray-100 font-bold text-sm text-slate-700 outline-none focus:border-blue-400 transition-colors"
                            value={textAnswers[gi] || ""} onChange={e => setTextAnswers(p => ({ ...p, [gi]: e.target.value }))} />
                        )}

                        {qt === "essay" && (
                          <div>
                            <textarea rows={5} placeholder="Write your response here…" className="w-full p-5 rounded-2xl bg-white border-2 border-gray-100 font-medium text-sm text-slate-700 outline-none focus:border-blue-400 resize-none leading-relaxed"
                              value={textAnswers[gi] || ""} onChange={e => setTextAnswers(p => ({ ...p, [gi]: e.target.value }))} />
                            <p className="text-xs font-black text-amber-500 uppercase tracking-widest mt-2">Essay – not auto-graded</p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="flex gap-4 pt-4">
                    {testPage > 0 && (
                      <button onClick={() => { setTestPage(p => p - 1); modalScrollRef.current?.scrollTo(0, 0); }} className="flex-1 py-5 bg-gray-100 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-gray-200 transition-all">← Back</button>
                    )}
                    {!isLastPg ? (
                      <button onClick={() => { setTestPage(p => p + 1); modalScrollRef.current?.scrollTo(0, 0); }} className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">Next →</button>
                    ) : (
                      <button onClick={() => setModalStage("result")} className="flex-1 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:bg-black transition-all">Submit Answers</button>
                    )}
                  </div>
                </div>
              )}

              {/* RESULT */}
              {modalStage === "result" && (
                <div className="space-y-10 py-4">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-yellow-400 text-white rounded-2xl flex items-center justify-center mx-auto shadow-2xl shadow-yellow-200 mb-6">
                      <Trophy size={68} />
                    </div>
                    <h3 className="text-6xl font-black text-slate-900 mb-2">
                      {maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0}%
                    </h3>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.4em] text-xs">
                      {totalScore} / {maxScore} points
                      {selectedEx.content.some(q => getQType(q) === "essay") && " · Essays excluded"}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-[0.25em] mb-4">Answer Review</h4>
                    {selectedEx.content.map((q, idx) => {
                      const qt = getQType(q);
                      const isEssay = qt === "essay";
                      const scoreResult = calculateQuestionScore(q, idx, choiceAnswers, matchAnswers, seqAnswers, textAnswers, fibAnswers);
                      const ok = isEssay ? null : scoreResult.earned === scoreResult.max && scoreResult.max > 0;
                      const partial = !isEssay && scoreResult.earned > 0 && scoreResult.earned < scoreResult.max;

                      return (
                        <div key={idx} className={`p-7 rounded-[2.5rem] border-2 ${isEssay ? "border-amber-200 bg-amber-50" : ok ? "border-emerald-200 bg-emerald-50" : partial ? "border-amber-200 bg-amber-50" : "border-rose-200 bg-rose-50"}`}>
                          <div className="flex items-start gap-4 mb-5">
                            <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${isEssay ? "bg-amber-200 text-amber-700" : ok ? "bg-emerald-200 text-emerald-700" : partial ? "bg-amber-200 text-amber-700" : "bg-rose-200 text-rose-700"}`}>{idx + 1}</span>
                            <p className="font-bold text-slate-800 text-sm leading-relaxed flex-1">{q.question}</p>
                            {!isEssay && (
                              <div className="text-right">
                                <span className={`text-xs font-black ${ok ? "text-emerald-600" : partial ? "text-amber-600" : "text-rose-600"}`}>{scoreResult.earned}/{scoreResult.max}</span>
                                {ok ? <CheckCircle2 size={20} className="text-emerald-500 shrink-0 ml-2 inline" /> : partial ? <span className="text-amber-500 ml-2">~</span> : <XCircle size={20} className="text-rose-500 shrink-0 ml-2 inline" />}
                              </div>
                            )}
                          </div>

                          {(qt === "mcq" || !q.type || qt === "true_false") && (() => {
                            const mq = q as MCQQuestion;
                            return (
                              <div className="grid gap-2">
                                {mq.options.map((opt, i) => {
                                  const correctArr = mq.correctAnswer;
                                  const userArr = choiceAnswers[idx] || [];
                                  const isCorrect = correctArr.includes(i);
                                  const isUser = userArr.includes(i);
                                  return (
                                    <div key={i} className={`p-3.5 rounded-xl flex items-center gap-3 text-sm font-bold ${isCorrect ? "bg-emerald-100 text-emerald-700 border border-emerald-200" : isUser && !isCorrect ? "bg-rose-100 text-rose-700 border border-rose-200" : "bg-white/60 text-slate-400 border border-transparent"}`}>
                                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${isCorrect ? "bg-emerald-500 text-white" : isUser ? "bg-rose-500 text-white" : "bg-gray-200 text-gray-500"}`}>{String.fromCharCode(65 + i)}</span>
                                      <span className="flex-1">{opt}</span>
                                      {isCorrect && <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />}
                                      {isUser && !isCorrect && <XCircle size={14} className="text-rose-500 shrink-0" />}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })()}

                          {(qt === "gap_filling" || qt === "short_answer") && (() => {
                            const correctAns = qt === "gap_filling" ? (q as GapFillingQuestion).correctAnswer : (q as ShortAnswerQuestion).correctAnswer;
                            const userAns = textAnswers[idx] || "(no answer)";
                            return (
                              <div className="grid gap-2 text-sm">
                                <div className={`p-4 rounded-xl flex items-center gap-3 font-bold border ${ok ? "bg-emerald-100 border-emerald-200 text-emerald-700" : "bg-rose-100 border-rose-200 text-rose-700"}`}>
                                  <span className="text-xs uppercase tracking-widest font-black shrink-0 w-16">Yours</span>
                                  <span>{userAns}</span>
                                  {ok ? <CheckCircle2 size={14} className="ml-auto" /> : <XCircle size={14} className="ml-auto" />}
                                </div>
                                {!ok && (
                                  <div className="p-4 rounded-xl flex items-center gap-3 font-bold bg-emerald-100 border border-emerald-200 text-emerald-700">
                                    <span className="text-xs uppercase tracking-widest font-black shrink-0 w-16">Correct</span>
                                    <span>{correctAns}</span>
                                    <CheckCircle2 size={14} className="ml-auto" />
                                  </div>
                                )}
                              </div>
                            );
                          })()}

                          {(qt === "sequencing" || qt === "ordering") && (() => {
                            const sq = q as SequencingQuestion;
                            const given = seqAnswers[idx] || [...(sq.sequence || sq.correctAnswer)];
                            return (
                              <div className="grid gap-2 text-sm">
                                {sq.correctAnswer.map((step, i) => {
                                  const match = given[i] === step;
                                  return (
                                    <div key={i} className={`p-3.5 rounded-xl flex items-center gap-3 font-bold border ${match ? "bg-emerald-100 border-emerald-200 text-emerald-700" : "bg-rose-100 border-rose-200 text-rose-700"}`}>
                                      <span className="w-6 h-6 rounded-lg bg-white/60 flex items-center justify-center text-xs font-black">{i + 1}</span>
                                      <span className="flex-1">
                                        {!match && <span className="line-through opacity-50 mr-2">{given[i]}</span>}
                                        {step}
                                      </span>
                                      {match ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })()}

                          {qt === "matching" && (() => {
                            const mq = q as MatchingQuestion;
                            const given = matchAnswers[idx] || {};
                            return (
                              <div className="grid gap-2 text-sm">
                                {mq.pairs.map((pair, i) => {
                                  const right = given[pair.left] === pair.right;
                                  return (
                                    <div key={i} className={`p-3.5 rounded-xl flex items-center gap-3 font-bold border ${right ? "bg-emerald-100 border-emerald-200 text-emerald-700" : "bg-rose-100 border-rose-200 text-rose-700"}`}>
                                      <span>{pair.left}</span>
                                      <ArrowRight size={12} className="shrink-0" />
                                      <span className="flex-1">{given[pair.left] || "(no answer)"}</span>
                                      {!right && <span className="text-emerald-700 text-xs font-black ml-auto">✓ {pair.right}</span>}
                                      {right ? <CheckCircle2 size={14} className="ml-2" /> : <XCircle size={14} />}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })()}

                          {qt === "fill_in_blank" && (() => {
                            const fq = q as FillInBlankQuestion;
                            const given = fibAnswers[idx] || [];
                            return (
                              <div className="grid gap-2 text-sm">
                                {fq.blanks.map((blank, bi) => {
                                  const right = (given[bi] || "").trim().toLowerCase() === blank.trim().toLowerCase();
                                  return (
                                    <div key={bi} className={`p-3.5 rounded-xl flex items-center gap-3 font-bold border ${right ? "bg-emerald-100 border-emerald-200 text-emerald-700" : "bg-rose-100 border-rose-200 text-rose-700"}`}>
                                      <span className="text-xs uppercase tracking-widest font-black shrink-0 w-14">Blank {bi + 1}</span>
                                      <span className="flex-1">{given[bi] || "(no answer)"}</span>
                                      {!right && <span className="text-emerald-700 text-xs font-black ml-auto">✓ {blank}</span>}
                                      {right ? <CheckCircle2 size={14} className="ml-2" /> : <XCircle size={14} />}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })()}

                          {qt === "essay" && (q as EssayQuestion).sampleAnswer && (
                            <div className="p-4 rounded-xl bg-amber-100 border border-amber-200 text-sm text-amber-800 font-medium leading-relaxed">
                              <span className="font-black text-xs uppercase tracking-widest block mb-1.5">Sample Answer</span>
                              {(q as EssayQuestion).sampleAnswer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <button type="button" onClick={() => setSelectedEx(null)} className="w-full py-4 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-full font-semibold text-sm tracking-wide shadow-lg transition-all">
                    Return to exercises
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════
          H5P MODAL
      ══════════════════════════════════════ */}
      {selectedH5P && (
        <div className="fixed top-20 left-0 right-0 bottom-0 z-999 bg-slate-50 flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-4">
              <button type="button" aria-label="Go back" onClick={() => setSelectedH5P(null)} className="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h3 className="font-serif font-bold text-lg text-slate-900">{selectedH5P.title}</h3>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Interactive module</p>
              </div>
            </div>
            <button type="button" aria-label="Close" onClick={() => setSelectedH5P(null)} className="w-11 h-11 rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-600 flex items-center justify-center transition-colors">
              <X size={22} />
            </button>
          </div>
          <div className="w-full bg-gray-100 relative" style={{ height: "100dvh" }}>
            {h5pIframeLoading && (
              <div className="absolute inset-0 bg-white flex flex-col items-center justify-center z-10">
                <Loader2 className="animate-spin text-purple-600 mb-4" size={48} />
                <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Loading Interactive Content...</p>
              </div>
            )}
            <iframe
              src={selectedH5P.embedUrl}
              title={selectedH5P.title}
              className="w-full h-full border-0 bg-white"
              allowFullScreen
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              onLoad={() => setH5pIframeLoading(false)}
            />
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 20px; border: 4px solid transparent; }
      `}</style>
    </main>
  );
}

export default Activities;