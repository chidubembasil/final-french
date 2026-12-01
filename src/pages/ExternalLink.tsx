/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  ArrowLeft,
  ExternalLink,
  Search,
  Share2,
  Copy,
  Check,
  Link2,
  MessageCircle,
  Facebook,
  Sparkles,
} from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ResourceLink {
  id: number;
  title: string;
  url: string;
  description: string;
  category?: string;
  level?: string;
  skillType?: string;
  theme?: string;
  sourceType?: "pedagogy" | "resource";
}

// ─── Mock data (used when API is not connected / returns empty) ────────────────
const MOCK_LINKS: ResourceLink[] = [
  {
    id: 1,
    title: "TV5MONDE Enseigner",
    url: "https://enseigner.tv5monde.com",
    description: "Fiches pédagogiques et ressources audiovisuelles pour enseigner le français langue étrangère.",
    category: "Video Resources",
    level: "All Levels",
    skillType: "Listening",
    theme: "Culture",
    sourceType: "resource",
  },
  {
    id: 2,
    title: "IfClasse Portail Pédagogique",
    url: "http://ifclasse.institutfrancais.com/",
    description: "Portail officiel de l'Institut français avec des ressources pédagogiques complètes.",
    category: "Official Portal",
    level: "All Levels",
    skillType: "Reading",
    theme: "General",
    sourceType: "resource",
  },
  {
    id: 3,
    title: "Le Français dans le Monde",
    url: "https://www.fdlm.org",
    description: "Revue internationale dédiée à l'enseignement et à la diffusion du français.",
    category: "Magazine",
    level: "Intermediate",
    skillType: "Reading",
    theme: "Culture",
    sourceType: "resource",
  },
  {
    id: 4,
    title: "Français Authentique",
    url: "https://www.francaisauthentique.com",
    description: "Méthode naturelle pour apprendre le français avec des contenus authentiques.",
    category: "Learning Method",
    level: "All Levels",
    skillType: "Listening",
    theme: "Daily Life",
    sourceType: "resource",
  },
  {
    id: 5,
    title: "RFI Savoirs",
    url: "https://savoirs.rfi.fr",
    description: "Ressources radiophoniques et exercices de compréhension orale en français.",
    category: "Radio / Audio",
    level: "Beginner",
    skillType: "Listening",
    theme: "News & Media",
    sourceType: "resource",
  },
  {
    id: 6,
    title: "Bonjour de France",
    url: "https://www.bonjourdefrance.com",
    description: "Exercices interactifs de grammaire, vocabulaire et conjugaison gratuits.",
    category: "Grammar",
    level: "All Levels",
    skillType: "Writing",
    theme: "Grammar",
    sourceType: "resource",
  },
  {
    id: 7,
    title: "DELF DALF Official",
    url: "https://www.france-education-international.fr/diplome/delf-dalf",
    description: "Site officiel des certifications DELF et DALF pour tous les niveaux.",
    category: "Certification",
    level: "All Levels",
    skillType: "All Skills",
    theme: "Assessment",
    sourceType: "resource",
  },
  {
    id: 8,
    title: "Larousse Conjugaison",
    url: "https://www.larousse.fr/conjugaison",
    description: "Conjugueur en ligne complet pour tous les verbes français.",
    category: "Reference",
    level: "All Levels",
    skillType: "Writing",
    theme: "Grammar",
    sourceType: "resource",
  },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format";

const VISIT_BTN =
  "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md shadow-blue-900/10 transition-all active:scale-95";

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

// ─── Helpers ──────────────────────────────────────────────────────────────────
const truncate = (text: string, maxLen = 80): string => {
  if (!text) return "";
  return text.length <= maxLen ? text : text.slice(0, maxLen).trimEnd() + "…";
};

const XLogo = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// ─── Component ────────────────────────────────────────────────────────────────
function ExternalLinksPage() {
  const navigate = useNavigate();
  const [links, setLinks] = useState<ResourceLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sharingId, setSharingId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);

  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  useEffect(() => {
    const fetchLinks = async () => {
      setLoading(true);
      try {
        const [pedRes, resRes] = await Promise.all([
          fetch(`${CLIENT_KEY}/api/pedagogies`),
          fetch(`${CLIENT_KEY}/api/resources`),
        ]);

        const pedJson = await pedRes.json();
        const resJson = await resRes.json();

        const pedData = Array.isArray(pedJson) ? pedJson : pedJson.data || [];
        const resData = Array.isArray(resJson) ? resJson : resJson.data || [];

        const normalizedPed = pedData.map((p: any) => ({
          id: p.id,
          sourceType: "pedagogy" as const,
          ...(p.attributes || p),
        }));

        const normalizedRes = resData.map((r: any) => ({
          id: r.id,
          sourceType: "resource" as const,
          ...(r.attributes || r),
        }));

        const combined = [...normalizedPed, ...normalizedRes].filter(
          (item) => item.url && item.title
        );

        if (combined.length > 0) {
          setLinks(combined);
          setUsingMock(false);
        } else {
          setLinks(MOCK_LINKS);
          setUsingMock(true);
        }
      } catch {
        setLinks(MOCK_LINKS);
        setUsingMock(true);
      } finally {
        setLoading(false);
      }
    };
    fetchLinks();

    const handleClickOutside = (e: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(e.target as Node)) {
        setSharingId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [CLIENT_KEY]);

  const filteredLinks = useMemo(() => {
    if (!searchQuery.trim()) return links;
    const q = searchQuery.toLowerCase();
    return links.filter(
      (l) =>
        l.title?.toLowerCase().includes(q) ||
        l.description?.toLowerCase().includes(q) ||
        l.category?.toLowerCase().includes(q)
    );
  }, [links, searchQuery]);

  const handleShare = (
    e: React.MouseEvent,
    platform: string,
    item: ResourceLink
  ) => {
    e.stopPropagation();
    const shareUrl = item.url;
    const text = `Check out this resource: ${item.title}`;

    if (platform === "copy") {
      navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
      setSharingId(null);
      return;
    }

    const shareLinks: Record<string, string> = {
      x: `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      instagram: `https://www.instagram.com/`,
    };

    const target = shareLinks[platform];
    if (target) window.open(target, "_blank", "noopener,noreferrer");
    setSharingId(null);
  };

  const ShareDropdown = ({ item }: { item: ResourceLink }) => (
    <div
      ref={shareMenuRef}
      className="absolute bottom-12 left-0 md:left-auto md:right-0 z-30 bg-white border border-slate-100 p-2 rounded-2xl shadow-xl flex items-center gap-1 min-w-max"
      onClick={(e) => e.stopPropagation()}
    >
      <button type="button" aria-label="Share on X" onClick={(e) => handleShare(e, "x", item)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors" title="Share on X">
        <XLogo className="w-4 h-4" />
      </button>
      <button type="button" aria-label="Share on WhatsApp" onClick={(e) => handleShare(e, "whatsapp", item)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-green-50 text-green-600 transition-colors" title="Share on WhatsApp">
        <MessageCircle size={18} />
      </button>
      <button type="button" aria-label="Share on Facebook" onClick={(e) => handleShare(e, "facebook", item)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-blue-50 text-blue-600 transition-colors" title="Share on Facebook">
        <Facebook size={18} />
      </button>
      <button type="button" aria-label="Share on Instagram" onClick={(e) => handleShare(e, "instagram", item)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-pink-50 text-pink-500 transition-colors" title="Share on Instagram">
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      </button>
      <div className="w-px h-5 bg-slate-200 mx-1" />
      <button type="button" aria-label="Copy link" onClick={(e) => handleShare(e, "copy", item)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors" title="Copy link">
        {copiedId === item.id ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
      </button>
    </div>
  );

  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen relative">

      {/* Hero */}
      <div className="home-hero relative w-full h-[70dvh] min-h-[480px] overflow-hidden bg-slate-950">
        <img
          src={HERO_IMAGE}
          alt="External resources"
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
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                <Link2 size={14} className="text-blue-400" />
                Curated links
              </span>
              {usingMock && !loading && (
                <span className="inline-flex items-center px-3 py-1.5 bg-amber-500/20 text-amber-200 border border-amber-400/30 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Demo mode
                </span>
              )}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-[1.05] tracking-tight">
              External Resource Links
            </h1>
            <p className="text-white/75 mt-4 max-w-2xl text-base md:text-lg leading-relaxed font-light">
              Hand-picked pedagogical links, references, and digital tools from trusted French language sources.
            </p>
          </div>
        </div>
      </div>

      <div className="py-12 md:py-16 px-6 max-w-7xl mx-auto">
        <SectionHeader
          badge="Directory"
          title="Browse"
          accent="Links"
          description="Search our collection of external pedagogical resources for teachers and learners."
        />

        {/* Search */}
        <div className="mb-8 bg-white p-4 md:p-6 rounded-2xl shadow-lg shadow-slate-900/5 border border-slate-100">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search links..."
                className="w-full pl-12 pr-5 py-3.5 rounded-full border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-700 placeholder:text-slate-400 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-700">
                <Link2 size={16} className="text-blue-600" />
                {filteredLinks.length} link{filteredLinks.length !== 1 ? "s" : ""}
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-4 py-2.5 rounded-full bg-slate-100 text-slate-500 text-sm font-semibold hover:bg-slate-200 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading links" />
        ) : filteredLinks.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <Link2 size={40} className="mx-auto mb-4 text-slate-300" />
            <p className="text-slate-500">No links match your search.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 overflow-x-auto">
            <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-5 bg-slate-50 border-b border-slate-100">
              <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Title</div>
              <div className="col-span-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</div>
              <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Link</div>
              <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">Share</div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredLinks.map((item) => (
                <div key={`${item.sourceType}-${item.id}`} className="transition-colors hover:bg-slate-50/80">
                  {/* Mobile */}
                  <div className="flex md:hidden flex-col gap-3 px-5 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100">
                        <ExternalLink size={16} className="text-blue-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif font-bold text-sm text-slate-800 leading-tight">{item.title}</p>
                        {item.category && (
                          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mt-0.5">{item.category}</p>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{truncate(item.description, 90)}</p>
                    <div className="flex items-center gap-3">
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className={VISIT_BTN} onClick={(e) => e.stopPropagation()}>
                        Visit <ExternalLink size={12} />
                      </a>
                      <div className="relative">
                        <button
                          type="button"
                          aria-label="Share resource"
                          onClick={(e) => { e.stopPropagation(); setSharingId(sharingId === item.id ? null : item.id); }}
                          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${sharingId === item.id ? "bg-red-600 text-white border-red-600" : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50"}`}
                        >
                          <Share2 size={16} />
                        </button>
                        {sharingId === item.id && <ShareDropdown item={item} />}
                      </div>
                    </div>
                  </div>

                  {/* Desktop */}
                  <div className="hidden md:grid grid-cols-12 gap-5 px-8 py-6 items-center">
                    <div className="col-span-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100">
                          <ExternalLink size={16} className="text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif font-bold text-sm text-slate-800 leading-tight">{item.title}</p>
                          {item.category && (
                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mt-0.5">{item.category}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-4">
                      <p className="text-sm text-slate-500 leading-relaxed">{truncate(item.description, 90)}</p>
                    </div>
                    <div className="col-span-3">
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className={VISIT_BTN} onClick={(e) => e.stopPropagation()}>
                        Visit <ExternalLink size={12} />
                      </a>
                    </div>
                    <div className="col-span-2 flex justify-center relative">
                      <button
                        type="button"
                        aria-label="Share resource"
                        onClick={(e) => { e.stopPropagation(); setSharingId(sharingId === item.id ? null : item.id); }}
                        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${sharingId === item.id ? "bg-red-600 text-white border-red-600" : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50"}`}
                      >
                        <Share2 size={16} />
                      </button>
                      {sharingId === item.id && <ShareDropdown item={item} />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && filteredLinks.length > 0 && (
          <p className="text-center text-xs text-slate-400 font-medium mt-10">
            {filteredLinks.length} external resource{filteredLinks.length !== 1 ? "s" : ""} listed
          </p>
        )}
      </div>
    </main>
  );
}

export default ExternalLinksPage;