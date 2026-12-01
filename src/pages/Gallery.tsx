import { useState, useEffect, useMemo, useCallback } from "react";
import { Camera, Grid3X3, List, ZoomIn, ChevronRight, ChevronLeft, PlayCircle, Image, X, ArrowLeft, Sparkles, Video } from "lucide-react";
import img1 from "../assets/img/_A1A4699.jpg"
interface GalleryImage {
  id: number;
  title: string;
  slug: string;
  description: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  category: string;
  publishedAt: string;
  purpose?: string;
  subPurpose?: string;
}

interface GalleryHero {
  title: string;
  description: string;
  mediaUrl: string;
}

// --- MOCK DATA FOR FALLBACK ---
const MOCK_HERO_DATA: GalleryHero = {
  title: "Our Gallery",
  description: "Get a peek into our events, projects, and activities in and around Nigeria.",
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

function Gallery() {
  const [allImages, setAllImages] = useState<GalleryImage[]>([]);
  const [heroData, setHeroData] = useState<GalleryHero | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingHero, setLoadingHero] = useState<boolean>(true);
  const [view, setView] = useState<"grid" | "list">("grid");
  
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeMediaType, setActiveMediaType] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  const MEDIA_TYPES = ["All", "Image", "Video"];

  // --- Dynamically generate categories from data (Formatted) ---
  const categories = useMemo(() => {
    const rawCategories = Array.from(new Set(allImages.map(img => img.category).filter(Boolean)));
    
    const formatted = rawCategories.map(cat => 
      cat
        .replace(/-/g, " ") // Remove hyphens
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Title Case
        .join(" ")
    );

    return ["All", ...formatted.sort()];
  }, [allImages]);

  // --- Client-Side Filtering with useMemo ---
  const filteredImages = useMemo(() => {
    return allImages.filter((img) => {
      const normalizedImgCat = img.category?.replace(/-/g, " ").toLowerCase();
      const normalizedActiveCat = activeCategory.toLowerCase();

      const matchesCategory = activeCategory === "All" || 
        normalizedImgCat === normalizedActiveCat;
        
      const matchesMediaType = activeMediaType === "All" || 
        img.mediaType?.toLowerCase() === activeMediaType.toLowerCase();
        
      return matchesCategory && matchesMediaType;
    });
  }, [allImages, activeCategory, activeMediaType]);

  // --- Handlers wrapped in useCallback to resolve dependency warnings ---
  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage?.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  }, [filteredImages, selectedImage]);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage?.id);
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[prevIndex]);
  }, [filteredImages, selectedImage]);

  // Close modal on Escape key and prevent body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    if (selectedImage) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedImage, handleNext, handlePrev]);

  // --- Data Fetching (Fetch once) ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${CLIENT_KEY}/api/galleries`);
        if (!response.ok) throw new Error("API Network Response error");
        const data = await response.json();
        
        const rawData = Array.isArray(data) ? data : (data.data || []);

        // Separate hero and gallery items
        const hero = rawData.find((item: GalleryImage) => item.purpose === "Other Page" && item.subPurpose === "Gallery");
        
        // --- LOGIC: If hero found, set it, else use mock data ---
        if (hero) {
            setHeroData(hero);
        } else {
            setHeroData(MOCK_HERO_DATA);
        }
        
        const displayItems = rawData.filter((item: GalleryImage) => item.purpose !== "Other Page");
        setAllImages(displayItems);

      } catch (err) {
        console.error("Gallery fetch error:", err);
        // --- LOGIC: Fallback to mock data on fetch failure ---
        setHeroData(MOCK_HERO_DATA);
      } finally {
        setLoading(false);
        setLoadingHero(false);
      }
    };

    fetchData();
  }, [CLIENT_KEY]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, activeMediaType]);

  const totalPages = Math.ceil(filteredImages.length / itemsPerPage);
  const currentImages = filteredImages.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePaginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });    
  };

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
              src={heroData?.mediaUrl}
              alt="Gallery Hero"
              className="home-hero__image absolute inset-0 w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
            <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />

            <div className="absolute inset-0 flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-16 lg:px-24 z-10">
              <div className="max-w-4xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                    <Camera size={14} className="text-blue-400" />
                    Visual Documentation
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.05] tracking-tight">
                  {heroData?.title}
                </h1>
                <p className="text-white/75 mt-5 max-w-2xl text-base md:text-lg leading-relaxed font-light">
                  {heroData?.description}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="py-12 md:py-16 px-6 max-w-7xl mx-auto">
        <SectionHeader
          badge="Browse"
          title="Photo &"
          accent="Video Gallery"
          description="Explore moments from our events, projects, and French language initiatives across Nigeria."
        />

        {/* Filters */}
        <div className="mb-10 md:mb-12 bg-white p-4 md:p-6 rounded-2xl shadow-lg shadow-slate-900/5 border border-slate-100">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 w-full lg:w-auto">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider shrink-0">Type</span>
                <div className="flex bg-slate-100 p-1 rounded-full">
                  {MEDIA_TYPES.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setActiveMediaType(type)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${activeMediaType === type ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div className="hidden md:block h-8 w-px bg-slate-200" />
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar w-full pb-1">
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider shrink-0">Category</span>
                <div className="flex gap-2">
                  {categories.map((cat) => (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${activeCategory === cat ? "bg-blue-600 text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Layout</span>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200">
                <button
                  type="button"
                  className={`p-2.5 rounded-full transition-all ${view === "grid" ? "bg-white text-blue-700 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <Grid3X3 size={18}/>
                </button>
                <button
                  type="button"
                  className={`p-2.5 rounded-full transition-all ${view === "list" ? "bg-white text-blue-700 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                  onClick={() => setView("list")}
                  aria-label="List view"
                  title="List view"
                >
                  <List size={18}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading gallery" />
        ) : filteredImages.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <Image size={40} className="mx-auto mb-4 text-slate-300" />
            <p className="text-slate-500 mb-4">No items match your filters.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setActiveMediaType("All");
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md transition-all"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-500 text-center mb-8">
              Showing <span className="font-semibold text-blue-700">{filteredImages.length}</span> {filteredImages.length === 1 ? "item" : "items"}
            </p>

            <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8" : "flex flex-col gap-6"}>
              {currentImages.map((img) => (
                <div
                  key={img.id}
                  className={
                    view === "grid"
                      ? "relative aspect-square rounded-2xl overflow-hidden group cursor-pointer bg-white shadow-lg shadow-slate-900/5 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                      : "flex flex-col md:flex-row items-center gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer group"
                  }
                  onClick={() => setSelectedImage(img)}
                >
                  <div className={view === "grid" ? "w-full h-full" : "relative w-full md:w-60 h-60 overflow-hidden rounded-2xl shrink-0"}>
                    <img
                      src={img.mediaUrl}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {view === "grid" ? (
                    <>
                      <div className="absolute top-4 left-4 z-10">
                        {img.mediaType === "video" ? (
                          <div className="bg-red-600/90 p-2 rounded-full text-white shadow-lg backdrop-blur-sm"><PlayCircle size={16}/></div>
                        ) : (
                          <div className="bg-blue-600/90 p-2 rounded-full text-white shadow-lg backdrop-blur-sm"><Image size={16}/></div>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                        <div className="bg-white/20 p-4 rounded-full backdrop-blur-md border border-white/30 text-white"><ZoomIn size={28} /></div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-slate-950/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-white text-sm font-serif font-bold line-clamp-1">{img.title}</p>
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {img.mediaType === "video" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-700 text-[10px] font-bold uppercase"><Video size={11}/> Video</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase"><Image size={11}/> Image</span>
                        )}
                      </div>
                      <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{img.title}</h3>
                      <p className="text-slate-500 text-sm mt-2 line-clamp-2">{img.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <PageNav
              page={currentPage}
              total={totalPages}
              onPrev={() => handlePaginate(currentPage - 1)}
              onNext={() => handlePaginate(currentPage + 1)}
            />
          </>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-9999 flex flex-col bg-slate-950 overflow-y-auto"
          onClick={() => setSelectedImage(null)}
        >
          <div className="sticky top-0 left-0 w-full p-5 md:p-8 flex justify-between items-center bg-slate-950/90 backdrop-blur-xl border-b border-white/10 z-50">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              className="inline-flex items-center gap-3 text-white/70 hover:text-white transition-all group"
            >
              <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-white/15">
                <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
              </span>
              <span className="text-sm font-semibold hidden sm:inline">Back to gallery</span>
            </button>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              className="w-10 h-10 bg-red-500/20 text-red-400 hover:bg-red-600 hover:text-white rounded-full transition-all flex items-center justify-center border border-red-500/30"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
          </div>

          <div
            className="flex-1 w-full max-w-6xl mx-auto px-4 py-4 flex flex-col items-center justify-center min-h-max"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full text-white/70 hover:text-white transition-all hidden lg:flex items-center justify-center border border-white/10"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full text-white/70 hover:text-white transition-all hidden lg:flex items-center justify-center border border-white/10"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>

            <div className="relative w-full flex flex-col items-center">
              <div className="relative group max-w-full">
                {selectedImage.mediaType === "video" ? (
                  <video
                    src={selectedImage.mediaUrl}
                    controls
                    autoPlay
                    className="max-w-full max-h-[70vh] rounded-3xl shadow-2xl border border-white/10"
                  />
                ) : (
                  <img
                    src={selectedImage.mediaUrl}
                    loading="eager"
                    fetchPriority="high"
                    alt={selectedImage.title}
                    className="max-w-full max-h-[70vh] object-contain rounded-3xl shadow-2xl border border-white/10"
                  />
                )}

                <div className="flex lg:hidden justify-between w-full absolute top-1/2 -translate-y-1/2 px-2 pointer-events-none">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-3 bg-black/50 backdrop-blur-sm rounded-full text-white pointer-events-auto"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={24}/>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-3 bg-black/50 backdrop-blur-sm rounded-full text-white pointer-events-auto"
                    aria-label="Next image"
                  >
                    <ChevronRight size={24}/>
                  </button>
                </div>
              </div>

              <div className="mt-10 mb-20 text-center max-w-3xl px-4">
                <span className="inline-block px-4 py-1.5 bg-blue-600/20 text-blue-300 border border-blue-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
                  {selectedImage.category?.replace(/-/g, " ") || "Uncategorized"}
                </span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                  {selectedImage.title}
                </h2>
                <div className="flex justify-center gap-2 mb-6">
                  <span className="w-8 h-0.5 rounded-full bg-blue-500" />
                  <span className="w-8 h-0.5 rounded-full bg-white/20" />
                  <span className="w-8 h-0.5 rounded-full bg-red-500" />
                </div>
                <p className="text-white/70 text-base md:text-lg leading-relaxed">
                  {selectedImage.description || "No description available"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;