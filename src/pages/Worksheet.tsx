import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  Loader2,
  Play,
  BookOpen,
  Users,
  GraduationCap,
  Layers,
  ChevronRight,
  Archive,
  Sparkles,
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import img2 from "../assets/img/african-american-girl-comparing-course-notes-with-data-from-library-collection.jpg";
import img3 from "../assets/img/boy-studying-university-library.jpg";
import img4 from "../assets/img/handsome-sensitive-man-portrait.jpg";
import img5 from "../assets/img/pexels-vizito-visitor-management-system-297236022-13323678.jpg"



// ─── Types ────────────────────────────────────────────────────────────────────
interface WorksheetPdf {
  id: number;
  worksheetId: number;
  title: string;
  url: string;
  pdfViewUrl: string;
  createdAt: string;
}

interface Worksheet {
  id: number;
  title: string;
  slug: string;
  description: string;
  level: string;
  skillType: string;
  audience: string;
  theme: string;
  youtubeUrl: string;
  youtubeEmbedUrl: string;
  content: string;
  status: string;
  downloadable: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  pdfs: WorksheetPdf[];
}

// ─── Mock data (used when API is not connected) ────────────────────────────────
const MOCK_WORKSHEETS: Worksheet[] = [
  {
    id: 1,
    title: "Testing New",
    slug: "testing-new",
    description: "Test test test",
    level: "Beginner (A1)",
    skillType: "Reading",
    audience: "Children",
    theme: "Culture",
    youtubeUrl: "https://www.youtube.com/watch?v=Rac-Rps7z4M",
    youtubeEmbedUrl: "https://www.youtube.com/embed/Rac-Rps7z4M",
    content: "",
    status: "published",
    downloadable: true,
    publishedAt: null,
    createdAt: "2026-04-27T13:29:39.000Z",
    updatedAt: "2026-04-27T15:32:09.000Z",
    pdfs: [
      {
        id: 9,
        worksheetId: 1,
        title: "Teacher_Pedagogies.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        createdAt: "2026-04-27T15:32:09.000Z",
      },
      {
        id: 10,
        worksheetId: 1,
        title: "Teacher_Pedagogies_v2.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296575/atoilenaija/worksheets/ksgizwgxczsefrejn5sy",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296575/atoilenaija/worksheets/ksgizwgxczsefrejn5sy",
        createdAt: "2026-04-27T15:32:09.000Z",
      },
    ],
  },
  {
    id: 2,
    title: "Les Animaux de la Ferme",
    slug: "les-animaux-ferme",
    description: "Discover farm animals vocabulary through fun exercises and songs",
    level: "Beginner (A1)",
    skillType: "Listening",
    audience: "Children",
    theme: "Nature",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: "",
    status: "published",
    downloadable: true,
    publishedAt: "2026-04-01T00:00:00.000Z",
    createdAt: "2026-04-01T00:00:00.000Z",
    updatedAt: "2026-04-01T00:00:00.000Z",
    pdfs: [
      {
        id: 11,
        worksheetId: 2,
        title: "Animals_Vocabulary_Sheet.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        createdAt: "2026-04-01T00:00:00.000Z",
      },
    ],
  },
  {
    id: 3,
    title: "La Ville et les Transports",
    slug: "ville-transports",
    description: "Navigate city life and transportation vocabulary for intermediate learners",
    level: "Intermediate (B1)",
    skillType: "Speaking",
    audience: "Adolescent",
    theme: "Urban Life",
    youtubeUrl: "https://www.youtube.com/watch?v=Rac-Rps7z4M",
    youtubeEmbedUrl: "https://www.youtube.com/embed/Rac-Rps7z4M",
    content: "",
    status: "published",
    downloadable: true,
    publishedAt: "2026-03-15T00:00:00.000Z",
    createdAt: "2026-03-15T00:00:00.000Z",
    updatedAt: "2026-03-15T00:00:00.000Z",
    pdfs: [
      {
        id: 12,
        worksheetId: 3,
        title: "City_Transport_Exercises.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        createdAt: "2026-03-15T00:00:00.000Z",
      },
    ],
  },
  {
    id: 4,
    title: "Le Monde du Travail",
    slug: "monde-du-travail",
    description: "Professional French for adult learners entering the workplace",
    level: "Upper Intermediate (B2)",
    skillType: "Writing",
    audience: "Adult",
    theme: "Professional",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: "",
    status: "published",
    downloadable: true,
    publishedAt: "2026-02-20T00:00:00.000Z",
    createdAt: "2026-02-20T00:00:00.000Z",
    updatedAt: "2026-02-20T00:00:00.000Z",
    pdfs: [
      {
        id: 13,
        worksheetId: 4,
        title: "Workplace_French.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        createdAt: "2026-02-20T00:00:00.000Z",
      },
    ],
  },
  {
    id: 5,
    title: "Les Saisons et la Météo",
    slug: "saisons-meteo",
    description: "Elementary vocabulary for seasons and weather in French",
    level: "Elementary (A2)",
    skillType: "Reading",
    audience: "Children",
    theme: "Nature",
    youtubeUrl: "https://www.youtube.com/watch?v=Rac-Rps7z4M",
    youtubeEmbedUrl: "https://www.youtube.com/embed/Rac-Rps7z4M",
    content: "",
    status: "published",
    downloadable: true,
    publishedAt: "2026-01-10T00:00:00.000Z",
    createdAt: "2026-01-10T00:00:00.000Z",
    updatedAt: "2026-01-10T00:00:00.000Z",
    pdfs: [
      {
        id: 14,
        worksheetId: 5,
        title: "Seasons_Weather.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        createdAt: "2026-01-10T00:00:00.000Z",
      },
    ],
  },
  {
    id: 6,
    title: "Débat et Argumentation",
    slug: "debat-argumentation",
    description: "Master structured debate and argumentation skills in advanced French",
    level: "Upper Intermediate (B2)",
    skillType: "Speaking",
    audience: "Adult",
    theme: "Society",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: "",
    status: "published",
    downloadable: true,
    publishedAt: "2026-01-05T00:00:00.000Z",
    createdAt: "2026-01-05T00:00:00.000Z",
    updatedAt: "2026-01-05T00:00:00.000Z",
    pdfs: [
      {
        id: 15,
        worksheetId: 6,
        title: "Debate_Worksheet.pdf",
        url: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        pdfViewUrl: "https://res.cloudinary.com/dbrwenbbp/raw/upload/v1777296533/atoilenaija/worksheets/th0eq8hbc97ipk58kk1m",
        createdAt: "2026-01-05T00:00:00.000Z",
      },
    ],
  },
];

// ─── Constants ────────────────────────────────────────────────────────────────
const AUDIENCES = ["Children", "Adolescent", "Adult"] as const;
const LEVELS = ["Beginner (A1)", "Elementary (A2)", "Intermediate (B1)", "Upper Intermediate (B2)"] as const;

const AUDIENCE_META: Record<string, { icon: React.ReactNode; desc: string; image: string; subtitleClass: string; dot: string }> = {
  Children: {
    icon: <GraduationCap size={28} className="text-white" />,
    desc: "Fun exercises for young learners",
    image: img2,
    subtitleClass: "text-orange-300",
    dot: "bg-orange-400",
  },
  Adolescent: {
    icon: <Users size={28} className="text-white" />,
    desc: "Engaging content for teenagers",
    image: img3,
    subtitleClass: "text-sky-300",
    dot: "bg-blue-500",
  },
  Adult: {
    icon: <BookOpen size={28} className="text-white" />,
    desc: "Professional & academic content",
    image: img4,
    subtitleClass: "text-amber-200",
    dot: "bg-slate-400",
  },
};

const LEVEL_META: Record<string, { badge: string; badgeText: string; desc: string; border: string; image: string }> = {
  "Beginner (A1)": {
    badge: "bg-emerald-100 text-emerald-700", badgeText: "A1",
    desc: "Start from the very basics", border: "border-emerald-200",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80"
  },
  "Elementary (A2)": {
    badge: "bg-sky-100 text-sky-700", badgeText: "A2",
    desc: "Build everyday vocabulary", border: "border-sky-200",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80"
  },
  "Intermediate (B1)": {
    badge: "bg-amber-100 text-amber-700", badgeText: "B1",
    desc: "Express yourself with confidence", border: "border-amber-200",
    image: img5
  },
  "Upper Intermediate (B2)": {
    badge: "bg-rose-100 text-rose-700", badgeText: "B2",
    desc: "Master complex language skills", border: "border-rose-200",
    image: "https://images.unsplash.com/photo-1535515384173-d74166f26820?w=800&q=80"
  },
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1600&auto=format";

const PILL_BTN =
  "inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md shadow-blue-900/10 transition-all active:scale-95 disabled:opacity-50";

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
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
        <Sparkles size={14} />
        {badge}
      </div>
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
        {title} {accent && <span className="text-red-600">{accent}</span>}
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

function LoadingSpinner({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-slate-200" />
        <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-t-blue-600 border-r-red-500 animate-spin" />
      </div>
      <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">{label}</p>
    </div>
  );
}

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-3 text-slate-500 hover:text-blue-700 transition-all group mb-8"
    >
      <span className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-slate-50 shadow-sm">
        <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
      </span>
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
}

// ─── Normalizers (put here) ───────────────────────────────────────────────────
const normalizeAudience = (s?: string) => {
  const v = (s || "").toLowerCase();
  if (v.includes("child")) return "Children";
  if (v.includes("adolescent") || v.includes("teen") || v.includes("youth")) return "Adolescent";
  if (v.includes("adult")) return "Adult";
  return "Children";
};

const normalizeLevel = (s?: string) => {
  const v = (s || "").toLowerCase();
  if (v.includes("a1") || v.includes("beginner")) return "Beginner (A1)";
  if (v.includes("a2") || v.includes("elementary")) return "Elementary (A2)";
  if (v.includes("b2") || v.includes("upper")) return "Upper Intermediate (B2)";
  if (v.includes("b1") || v.includes("intermediate")) return "Intermediate (B1)";
  return "Beginner (A1)";
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getYoutubeThumbnail = (embedUrl: string): string => {
  const match = embedUrl.match(/embed\/([^?&]+)/);
  return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : "";
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const formatFileSize = (_url: string): string => {
  // Real file sizes would come from the API; using a placeholder
  const sizes = ["208 Ko", "1 Mo", "625 Ko", "550 Ko", "282 Ko", "460 Ko"];
  return sizes[Math.floor(Math.random() * sizes.length)];
};

// ─── Sub-component: Worksheet Detail Page ─────────────────────────────────────
function WorksheetDetail({
  worksheet,
  onBack,
}: {
  worksheet: Worksheet;
  onBack: () => void;
}) {
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [downloadingAll, setDownloadingAll] = useState(false);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleDownloadSingle = async (pdf: WorksheetPdf) => {
    setDownloadingId(pdf.id);
    try {
      const response = await fetch(pdf.url);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = pdf.title.endsWith(".pdf") ? pdf.title : `${pdf.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      console.error("Download failed");
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDownloadAll = async () => {
    setDownloadingAll(true);
    try {
      const zip = new JSZip();
      await Promise.all(
        worksheet.pdfs.map(async (pdf) => {
          const response = await fetch(pdf.url);
          const blob = await response.blob();
          zip.file(pdf.title.endsWith(".pdf") ? pdf.title : `${pdf.title}.pdf`, blob);
        })
      );
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `${worksheet.slug}-worksheets.zip`);
    } catch {
      console.error("Download all failed");
    } finally {
      setDownloadingAll(false);
    }
  };

  const lm = LEVEL_META[worksheet.level] || LEVEL_META["Beginner (A1)"];

  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-3 text-slate-500 hover:text-blue-700 transition-all group shrink-0"
          >
            <span className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center group-hover:bg-slate-50">
              <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            </span>
            <span className="text-sm font-semibold hidden sm:inline">Back to worksheets</span>
          </button>
          {worksheet.pdfs.length > 1 && (
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={downloadingAll}
              className={PILL_BTN}
            >
              {downloadingAll ? <Loader2 className="animate-spin" size={16} /> : <Archive size={16} />}
              Download all
            </button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 md:py-14">
        <div className="flex flex-wrap gap-2 mb-5">
          <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-full border ${lm.badge} ${lm.border}`}>
            {lm.badgeText}
          </span>
          <span className="text-[10px] font-bold uppercase px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            {worksheet.audience}
          </span>
          {worksheet.theme && (
            <span className="text-[10px] font-bold uppercase px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              {worksheet.theme}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">
          {worksheet.title}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {worksheet.youtubeEmbedUrl && (
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-black">
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    src={worksheet.youtubeEmbedUrl}
                    title={worksheet.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {worksheet.description && (
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm">
                <p className="text-slate-600 text-lg leading-relaxed text-justify">{worksheet.description}</p>
              </div>
            )}

            {worksheet.content && (
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-serif font-bold text-slate-900 mb-4">Content</h3>
                <div
                  className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap wrap-break-words prose-p:my-4 prose-img:max-w-full prose-img:h-auto prose-table:overflow-x-auto prose-iframe:w-full"
                  dangerouslySetInnerHTML={{ __html: worksheet.content }}
                />
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg shadow-slate-900/5">
              <h3 className="text-lg font-serif font-bold text-slate-900 mb-6">
                Resources ({worksheet.pdfs.length})
              </h3>

              <div className="space-y-3">
                {worksheet.pdfs.map((pdf) => {
                  const fileSize = formatFileSize(pdf.url);
                  return (
                    <div
                      key={pdf.id}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
                    >
                      <div className="w-10 h-10 bg-red-50 rounded-2xl flex items-center justify-center shrink-0 border border-red-100">
                        <FileText size={18} className="text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-700 truncate">{pdf.title}</p>
                        <p className="text-xs text-slate-400">PDF · {fileSize}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDownloadSingle(pdf)}
                        disabled={downloadingId === pdf.id}
                        className="w-10 h-10 rounded-full border border-slate-200 bg-white text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm shrink-0 disabled:opacity-50 flex items-center justify-center"
                        aria-label={`Download ${pdf.title}`}
                      >
                        {downloadingId === pdf.id ? (
                          <Loader2 className="animate-spin" size={16} />
                        ) : (
                          <Download size={16} />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
              <h3 className="text-sm font-serif font-bold text-slate-900 mb-4">Details</h3>
              {[
                { label: "Level", value: worksheet.level },
                { label: "Audience", value: worksheet.audience },
                { label: "Theme", value: worksheet.theme },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</span>
                  <span className="text-xs font-semibold text-slate-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ─── Main Worksheet Page ───────────────────────────────────────────────────────
function WorksheetPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams<{ slug: string }>();
  const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);

  // Navigation state
  type View = "audiences" | "levels" | "cards" | "detail";
  const [view, setView] = useState<View>("audiences");
  const [selectedAudience, setSelectedAudience] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedWorksheet, setSelectedWorksheet] = useState<Worksheet | null>(null);

  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  useEffect(() => {
    const fetchWorksheets = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${CLIENT_KEY}/api/worksheets`);
        if (!res.ok) throw new Error("API not available");
        const data = await res.json();
        const list = data.data || data;
        if (Array.isArray(list) && list.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const normalized = list.map((w: any) => ({
            ...w,
            audience: normalizeAudience(w.audience),
            level: normalizeLevel(w.level),
          }));
          setWorksheets(normalized);
          setUsingMock(false);
        } else {
          setWorksheets(MOCK_WORKSHEETS);
          setUsingMock(true);
        }
      } catch {
        setWorksheets(MOCK_WORKSHEETS);
        setUsingMock(true);
      } finally {
        setLoading(false);
      }
    };
    fetchWorksheets();
  }, [CLIENT_KEY]);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, view]);
  // When URL has /worksheet/:slug, auto-open that worksheet
useEffect(() => {
  if (slug && worksheets.length > 0) {
    const found = worksheets.find(w => w.slug === slug);
    if (found) {
      setSelectedWorksheet(found);
      setView("detail");
    }
  }
}, [slug, worksheets]);
  const filteredWorksheets = useMemo(() => {
    return worksheets.filter(
      (w) =>
        (!selectedAudience || w.audience === selectedAudience) &&
        (!selectedLevel || w.level === selectedLevel)
    );
  }, [worksheets, selectedAudience, selectedLevel]);

  // If showing detail page
  if (selectedWorksheet) {
  return (
    <WorksheetDetail
      worksheet={selectedWorksheet}
      onBack={() => {
        setSelectedWorksheet(null);          // <-- clears the detail view
        navigate('/worksheet', { replace: true });
        // go back to where you were
        if (selectedLevel) setView("cards");
        else if (selectedAudience) setView("levels");
        else setView("audiences");
      }} 
    />
  );
}
  

  if (loading) {
    return (
      <main className="bg-slate-50 min-h-screen">
        <div className="home-hero relative w-full h-[50dvh] min-h-[320px] overflow-hidden bg-slate-950">
          <img src={HERO_IMAGE} alt="" className="home-hero__image absolute inset-0 w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>
        <LoadingSpinner label="Loading worksheets" />
      </main>
    );
  }

  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen relative">

      {/* Hero */}
      <div className="home-hero relative w-full h-[70dvh] min-h-[480px] overflow-hidden bg-slate-950">
        <img
          src={HERO_IMAGE}
          alt="Pedagogical worksheets"
          className="home-hero__image absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />

        <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-20 px-6 md:px-16 lg:px-24 z-10">
          <div className="max-w-4xl">
            <button
              type="button"
              onClick={() => navigate("/resource")}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/80 text-xs font-semibold tracking-widest uppercase hover:bg-white/15 transition-colors"
            >
              <ArrowLeft size={14} />
              Back to resources
            </button>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                <BookOpen size={14} className="text-blue-400" />
                Classroom ready
              </span>
              {usingMock && (
                <span className="inline-flex items-center px-3 py-1.5 bg-amber-500/20 text-amber-200 border border-amber-400/30 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Demo mode
                </span>
              )}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-[1.05] tracking-tight">
              Pedagogical Worksheets
            </h1>
            <p className="text-white/75 mt-4 max-w-2xl text-base md:text-lg leading-relaxed font-light">
              Structured exercises for Children, Adolescents & Adults across A1 to B2 levels.
            </p>
          </div>
        </div>
      </div>

      <div className="py-12 md:py-16 px-6 max-w-7xl mx-auto">

        {/* ── VIEW: AUDIENCE SELECTION ── */}
        {view === "audiences" && (
          <>
            <SectionHeader
              badge="Step 1"
              title="Select"
              accent="Audience"
              description="Who are you teaching? Choose a learner group to browse worksheets."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
              {AUDIENCES.map((audience) => {
                const meta = AUDIENCE_META[audience];
                const count = worksheets.filter((w) => w.audience === audience).length;
                return (
                  <button
                    key={audience}
                    type="button"
                    onClick={() => { setSelectedAudience(audience); setView("levels"); }}
                    className="group relative min-h-[320px] rounded-2xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <img
                      src={meta.image}
                      alt={audience}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/55 to-slate-900/20" />
                    <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7">
                      <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                        {meta.icon}
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs font-bold tracking-[0.2em] uppercase ${meta.subtitleClass}`}>
                            {meta.desc.split(" ").slice(0, 2).join(" ")}
                          </span>
                          <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">{audience}</h3>
                        <p className="text-white/75 text-sm mb-3">{meta.desc}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-white/60 text-xs font-semibold">
                            {count} worksheet{count !== 1 ? "s" : ""}
                          </span>
                          <ArrowRight size={16} className="text-white opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ── VIEW: LEVEL SELECTION ── */}
        {view === "levels" && selectedAudience && (
          <>
            <BackButton
              label="Back to audiences"
              onClick={() => { setView("audiences"); setSelectedAudience(null); }}
            />
            <SectionHeader
              badge={selectedAudience}
              title="Select"
              accent="Level"
              description="Choose a CEFR level to see available worksheets."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {LEVELS.map((level) => {
                const lm = LEVEL_META[level];
                const count = worksheets.filter((w) => w.audience === selectedAudience && w.level === level).length;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => { setSelectedLevel(level); setView("cards"); }}
                    className={`group relative min-h-[260px] rounded-2xl overflow-hidden shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all text-left border ${lm.border}`}
                  >
                    <img
                      src={lm.image}
                      alt={level}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/55 to-slate-900/20" />
                    <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <span className={`text-sm font-bold px-3 py-1.5 rounded-full ${lm.badge}`}>{lm.badgeText}</span>
                        <Layers size={16} className="text-white/50" />
                      </div>
                      <div>
                        <h3 className="text-lg font-serif font-bold text-white mb-1 leading-tight">
                          {level.replace(/\s*\(.*?\)/, "")}
                        </h3>
                        <p className="text-white/75 text-sm mb-4">{lm.desc}</p>
                        <div className="flex items-center justify-between pt-3 border-t border-white/10">
                          <span className="text-xs font-semibold text-white/60">
                            {count} worksheet{count !== 1 ? "s" : ""}
                          </span>
                          <ArrowRight size={14} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ── VIEW: WORKSHEET CARDS ── */}
        {view === "cards" && selectedAudience && selectedLevel && (
          <>
            <BackButton
              label="Back to levels"
              onClick={() => { setView("levels"); setSelectedLevel(null); }}
            />
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wide mb-6 flex-wrap">
              <span>{selectedAudience}</span>
              <ChevronRight size={14} />
              <span>{selectedLevel}</span>
              <ChevronRight size={14} />
              <span className="text-blue-700">Worksheets</span>
            </div>

            <SectionHeader
              badge="Step 3"
              title={selectedLevel.replace(/\s*\(.*?\)/, "")}
              accent="Worksheets"
              description={`${filteredWorksheets.length} worksheet${filteredWorksheets.length !== 1 ? "s" : ""} available for ${selectedAudience.toLowerCase()} learners.`}
            />

            {filteredWorksheets.length === 0 ? (
              <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white shadow-sm">
                <BookOpen size={40} className="mx-auto mb-4 text-slate-300" />
                <p className="text-slate-500">No worksheets for this selection yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredWorksheets.map((ws) => {
                  const thumbnail = getYoutubeThumbnail(ws.youtubeEmbedUrl);
                  const lm = LEVEL_META[ws.level] || LEVEL_META["Beginner (A1)"];
                  return (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => navigate(`/worksheet/${ws.slug}`)}
                      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all text-left flex flex-col"
                    >
                      <div className="relative h-48 bg-slate-900 overflow-hidden">
                        {thumbnail ? (
                          <img
                            src={thumbnail}
                            alt={ws.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-blue-700 to-red-600">
                            <Play size={40} className="text-white/40" />
                          </div>
                        )}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40">
                          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl">
                            <Play size={22} className="text-red-600 ml-1" fill="currentColor" />
                          </div>
                        </div>
                        <div className="absolute top-3 left-3">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${lm.badge}`}>{lm.badgeText}</span>
                        </div>
                        <div className="absolute top-3 right-3">
                          <span className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-950/60 text-white backdrop-blur-sm border border-white/10">
                            <FileText size={10} /> {ws.pdfs.length} PDF{ws.pdfs.length !== 1 ? "s" : ""}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-lg font-serif font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors leading-tight line-clamp-2">
                          {ws.title}
                        </h3>
                        <p className="text-slate-500 text-sm line-clamp-2 mb-4 leading-relaxed flex-1">{ws.description}</p>
                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">{ws.theme}</span>
                          <ArrowRight size={16} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default WorksheetPage;