import { 
  Newspaper, Search, Calendar, MapPin, 
  Share2, MessageCircle, Linkedin, Facebook,
  Copy, Check, ChevronLeft, ChevronRight, Sparkles
} from "lucide-react";
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/img/_A1A4703.jpg"

// --- Types & Interfaces ---
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  updatedAt: string;
  language: string;
  state: string;
  slug: string;
}

interface GalleryHero {
  title: string;
  description: string;
  mediaUrl: string;
}

interface ApiResponseItem {
  id: number;
  attributes?: {
    title?: string;
    description?: string;
    mediaUrl?: string;
    purpose?: string;
    subPurpose?: string;
  } & Partial<BlogPost>;
  title?: string;
  description?: string;
  mediaUrl?: string;
  purpose?: string;
  subPurpose?: string;
}

// --- Mock Data ---
const MOCK_HERO: GalleryHero = {
  title: "Atoile News & Updates",
  description: "Stay informed with the latest developments, project milestones, and cultural events from the French Embassy Fund and our partners across Nigeria.",
  mediaUrl: img1
};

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
    <div className="flex justify-center items-center gap-4 mt-12">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={onPrev}
        className="w-12 h-12 rounded-full border border-slate-200 bg-white disabled:opacity-30 hover:bg-slate-50 transition-colors flex items-center justify-center shadow-sm"
      >
        <ChevronLeft size={22} className="text-slate-600" />
      </button>
      <span className="text-sm font-semibold text-slate-600 tabular-nums">
        Page {page} of {total}
      </span>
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

function ArticleCover({ src, title }: { src: string; title: string }) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <div className="w-full h-60 flex items-center justify-center bg-linear-to-br from-blue-700 via-blue-800 to-red-600">
        <Newspaper size={40} className="text-white/50" />
      </div>
    );
  }

  return (
    <div className="relative h-60 overflow-hidden">
      <img
        src={src}
        alt={title}
        onError={() => setImgError(true)}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

function News() {
  const XLogo = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
    </svg>
  );

  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [heroData, setHeroData] = useState<GalleryHero | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingHero, setLoadingHero] = useState<boolean>(true);
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeState, setActiveState] = useState<string>('All');
  
  const [sharingId, setSharingId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  const shareMenuRef = useRef<HTMLDivElement>(null);
  const formatDate = (dateString?: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('en-GB', { month: 'long' }); // August, not 8
  const year = date.getFullYear();
  return `${day} ${month}, ${year}`;
};

  const FILTER_OPTIONS = {
    categories: ['News', 'Announcement', 'Tutorial', 'Event', 'Update'],
    states: [
      "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
      "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo",
      "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
      "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
      "Sokoto", "Taraba", "Yobe", "Zamfara", "FCT"
    ]
  };

  useEffect(() => {
    fetch(`${CLIENT_KEY}/api/galleries`)
      .then(res => res.json())
      .then((res: ApiResponseItem[] | { data: ApiResponseItem[] }) => {
        const data = Array.isArray(res) ? res : (res.data || []);
        const hero = data.find((item: ApiResponseItem) => {
          const attr = item.attributes || item;
          return attr.purpose === "Other Page" && attr.subPurpose === "News";
        });
        if (hero) {
          const heroAttr = hero.attributes || hero;
          setHeroData({
            title: heroAttr.title || "",
            description: heroAttr.description || "",
            mediaUrl: heroAttr.mediaUrl || ""
          });
        }
      })
      .catch(err => {
        console.error("Hero Fetch Error:", err);
        // On error, heroData remains null and we use MOCK_HERO in render
      })
      .finally(() => setLoadingHero(false));

    const handleClickOutside = (event: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target as Node)) {
        setSharingId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [CLIENT_KEY]);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${CLIENT_KEY}/api/news`);
      const data = await res.json();
      const rawData = Array.isArray(data) ? data : (data.data || []);
      setBlogs(rawData);
    } catch (err) {
      console.error("News Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [CLIENT_KEY]);

  useEffect(() => { fetchBlogs(); }, [fetchBlogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = activeCategory === 'All' || post.category.toLowerCase() === activeCategory.toLowerCase();
      const matchesState = activeState === 'All' || post.state === activeState;
      return matchesSearch && matchesCat && matchesState;
    });
  }, [blogs, searchQuery, activeCategory, activeState]);

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const currentBlogs = filteredBlogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleShare = (platform: string, post: BlogPost) => {
    const url = `${window.location.origin}/#/news/${post.slug}`;
    const text = `Check out this news: ${post.title}`;
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
      return;
    }
    
    const links: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      x: `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    };
    window.open(links[platform], '_blank');
  };

  const handlePostClick = (post: BlogPost) => {
    navigate(`/news/${post.slug}`);
  };

  // ✅ Determine which hero to display
  const activeHero = heroData || MOCK_HERO;

  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen relative">

      {/* Hero */}
      <div className="home-hero relative w-full h-dvh min-h-[600px] overflow-hidden bg-slate-950">
        {loadingHero ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-2 border-white/10" />
              <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-blue-500 border-r-red-500 animate-spin" />
            </div>
            <p className="text-white/40 text-sm font-medium tracking-[0.25em] uppercase">Loading</p>
          </div>
        ) : (
          <>
            <img
              src={activeHero.mediaUrl}
              loading="eager"
              fetchPriority="high"
              className="home-hero__image absolute inset-0 w-full h-full object-cover"
              alt="News hero"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
            <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />

            <div className="absolute inset-0 flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-16 lg:px-24 z-10">
              <div className="max-w-4xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                    <Newspaper size={14} className="text-blue-400" />
                    {heroData ? "Press & Updates" : "Latest News"}
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.05] tracking-tight">
                  {activeHero.title}
                </h1>
                <p className="text-white/75 mt-5 max-w-2xl text-base md:text-lg leading-relaxed font-light">
                  {activeHero.description}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="py-12 md:py-16 px-6 max-w-7xl mx-auto">
        <SectionHeader
          badge="Browse"
          title="All"
          accent="Articles"
          description="Search and filter news, announcements, tutorials, and events from across Nigeria."
        />

        {/* Filters */}
        <div className="mb-10 md:mb-12 bg-white p-4 md:p-6 rounded-2xl shadow-lg shadow-slate-900/5 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3.5 rounded-full border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-700 placeholder:text-slate-400"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              />
            </div>
            <select
              aria-label="Filter by Category"
              className="px-5 py-3.5 rounded-full border border-slate-200 bg-slate-50 font-semibold text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30"
              value={activeCategory}
              onChange={(e) => { setActiveCategory(e.target.value); setCurrentPage(1); }}
            >
              <option value="All">All Categories</option>
              {FILTER_OPTIONS.categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              aria-label="Filter by Location"
              className="px-5 py-3.5 rounded-full border border-slate-200 bg-slate-50 font-semibold text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30"
              value={activeState}
              onChange={(e) => { setActiveState(e.target.value); setCurrentPage(1); }}
            >
              <option value="All">All Locations</option>
              {FILTER_OPTIONS.states.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading articles" />
        ) : currentBlogs.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <Newspaper size={40} className="mx-auto mb-4 text-slate-300" />
            <p className="text-slate-500">No articles found matching your filters.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {currentBlogs.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer relative flex flex-col"
                  onClick={() => handlePostClick(post)}
                >
                  <div className="absolute top-4 right-4 z-40">
                    <button
                      type="button"
                      aria-label="Share post"
                      onClick={(e) => { e.stopPropagation(); setSharingId(sharingId === post.id ? null : post.id); }}
                      className="w-10 h-10 bg-white/90 backdrop-blur-md border border-white/50 text-slate-600 rounded-full hover:bg-white hover:text-blue-600 transition-all flex items-center justify-center shadow-sm"
                    >
                      <Share2 size={16} />
                    </button>
                    {sharingId === post.id && (
                      <div
                        ref={shareMenuRef}
                        className="absolute right-0 mt-2 flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button type="button" aria-label="Share on Facebook" onClick={() => handleShare('facebook', post)} className="w-9 h-9 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-full transition-colors"><Facebook size={18} /></button>
                        <button type="button" aria-label="Share on WhatsApp" onClick={() => handleShare('whatsapp', post)} className="w-9 h-9 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-full transition-colors"><MessageCircle size={18} /></button>
                        <button type="button" aria-label="Share on X" onClick={() => handleShare('x', post)} className="w-9 h-9 flex items-center justify-center text-slate-900 hover:bg-slate-100 rounded-full transition-colors"><XLogo /></button>
                        <button type="button" aria-label="Share on LinkedIn" onClick={() => handleShare('linkedin', post)} className="w-9 h-9 flex items-center justify-center text-blue-700 hover:bg-blue-50 rounded-full transition-colors"><Linkedin size={18} /></button>
                        <button type="button" aria-label="Copy link" onClick={() => handleShare('copy', post)} className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                          {copiedId === post.id ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <ArticleCover src={post.coverImage} title={post.title} />
                    <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-blue-700 backdrop-blur-sm border border-white/50">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-slate-400 text-xs mb-3 flex-wrap">
                      <span className="flex items-center gap-1.5"><Calendar size={13}/> {formatDate(post.updatedAt)}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={13}/> {post.state}</span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed flex-1">{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>

            <PageNav
              page={currentPage}
              total={totalPages}
              onPrev={() => setCurrentPage(p => p - 1)}
              onNext={() => setCurrentPage(p => p + 1)}
            />
          </>
        )}
      </div>
    </main>
  );
}

export default News;