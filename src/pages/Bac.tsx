import {
  Laptop,
  Users,
  Briefcase,
  ChevronRight,
  Target,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  X,
  ChevronLeft,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef, useMemo } from "react";
import NigeriaMap from "../components/NigeriaMap";
import img1 from "../assets/img/_A1A4760.jpg";
import img3 from "../assets/img/phase2-2.jpeg";
import img4 from "../assets/img/phase2-3.jpeg";
import img5 from "../assets/img/phase2-8.jpeg";
import img6 from "../assets/img/phase2-4.jpeg";
import img7 from "../assets/img/phase2-6.jpeg";

interface GalleryHero {
  title: string;
  description: string;
  mediaUrl: string;
  purpose: string;
  subPurpose: string;
  slug?: string;
}

interface EventImage {
  id: number;
  title: string;
  coverImage: string;
  category: string;
}

interface StrapiAttributes extends GalleryHero {
  category?: string;
  coverImage?: string;
}

interface StrapiDataItem {
  id: number;
  attributes: StrapiAttributes;
}

interface StrapiResponse {
  data: StrapiDataItem[];
}

const MOCK_HERO: GalleryHero = {
  title: "Bilingual and Competitive (BAC)",
  description:
    "Strengthening the employability of Nigerian graduates through French language proficiency and digital resources.",
  mediaUrl: img1,
  purpose: "Other Page",
  subPurpose: "BAC",
};

const GOALS = [
  {
    icon: Target,
    title: "French for Specific Purposes",
    sub: "Specialized language training for sectors like business, diplomacy, healthcare, and technology.",
    iconBg: "bg-linear-to-br from-blue-600 to-blue-700",
    dot: "bg-blue-500",
  },
  {
    icon: Briefcase,
    title: "Enhanced Employability",
    sub: "Helping students gain international certifications (DELF/DALF) and prepare for global job markets.",
    iconBg: "bg-linear-to-br from-red-600 to-red-700",
    dot: "bg-red-500",
  },
  {
    icon: Laptop,
    title: "Modern Resource Centres",
    sub: "Upgrading digital employability centres in universities across Nigeria.",
    iconBg: "bg-linear-to-br from-blue-600 to-blue-700",
    dot: "bg-blue-500",
  },
  {
    icon: Users,
    title: "Professional Networking",
    sub: "Promoting student clubs and events that establish French as a key professional asset.",
    iconBg: "bg-linear-to-br from-slate-700 to-slate-900",
    dot: "bg-slate-400",
  },
] as const;


const FefBac = [
  {
    img: img7,

  },
  {
    img: img3,
 
  },
  {
    img: img4,

  },
  {
    img: img5,

  }, {
    img: img6,

  }, 
]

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
    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-5">
        <Sparkles size={14} />
        {badge}
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
        {title}{" "}
        {accent && <span className="text-red-600">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-5 text-gray-600 text-lg leading-relaxed">{description}</p>
      )}
      <div className="mt-6 flex justify-center gap-2">
        <span className="w-10 h-1 rounded-full bg-blue-700" />
        <span className="w-10 h-1 rounded-full bg-gray-200" />
        <span className="w-10 h-1 rounded-full bg-red-600" />
      </div>
    </div>
  );
}

function BAC() {
  const navigate = useNavigate();
  const projectGoalsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const [heroData, setHeroData] = useState<GalleryHero | null>(null);
  const [eventImages, setEventImages] = useState<EventImage[]>([]);
  const [loadingHero, setLoadingHero] = useState(true);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  useEffect(() => {
    fetch(`${CLIENT_KEY}/api/galleries`)
      .then((res) => res.json())
      .then((data: StrapiResponse | StrapiDataItem[]) => {
        const rawData = Array.isArray(data) ? data : data.data || [];

        const matchingHero = rawData.find((item: StrapiDataItem) => {
          const attr = item.attributes || item;
          return attr.purpose === "Other Page" && attr.subPurpose === "BAC";
        });

        if (matchingHero) {
          setHeroData(matchingHero.attributes || matchingHero);
        }

        const bacRegex = /-bac$/i;

        const bacGalleryImages = rawData
          .filter((item: StrapiDataItem) => {
            const attr = item.attributes || (item as unknown as StrapiAttributes);
            return attr.title && bacRegex.test(attr.title);
          })
          .map((item: StrapiDataItem) => {
            const attr = item.attributes || (item as unknown as StrapiAttributes);
            return {
              id: item.id,
              title: attr.title || "Gallery Image",
              coverImage: attr.mediaUrl || "",
              category: "Event",
            };
          });

        setEventImages(bacGalleryImages);
      })
      .catch((err) => {
        console.error("Data Fetch Error:", err);
      })
      .finally(() => {
        setLoadingHero(false);
        setLoadingGallery(false);
      });
  }, [CLIENT_KEY]);

  // useEffect(() => {
  //   if (!loadingGallery) {
  //     galleryRef.current?.scrollIntoView({ behavior: "smooth" });
  //   }
  // }, [currentPage, loadingGallery]);

  const activeHero = heroData || MOCK_HERO;

  const { currentGalleryItems, totalPages } = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return {
      currentGalleryItems: eventImages.slice(indexOfFirstItem, indexOfLastItem),
      totalPages: Math.ceil(eventImages.length / itemsPerPage),
    };
  }, [eventImages, currentPage, itemsPerPage]);

  const scrollToProjectGoals = () =>
    projectGoalsRef.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToGallery = () => galleryRef.current?.scrollIntoView({ behavior: "smooth" });

  const handleRedirect = () => {
    window.open("https://bac-retour-ng.vercel.app/", "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-slate-50 scroll-smooth">
      {selectedImg && (
        <div
          className="fixed inset-0 z-9999 bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          onClick={() => setSelectedImg(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelectedImg(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            onClick={() => setSelectedImg(null)}
            aria-label="Close image"
          >
            <X size={24} />
          </button>
          <img
            src={selectedImg}
            loading="eager"
            fetchPriority="high"
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
            alt="Full size gallery view"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Hero */}
      <div className="home-hero relative w-full h-dvh min-h-[600px] overflow-hidden bg-slate-950">
        {loadingHero ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-2 border-white/10" />
              <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-blue-500 border-r-red-500 animate-spin" />
            </div>
            <p className="text-white/40 text-sm font-medium tracking-[0.25em] uppercase">
              Loading
            </p>
          </div>
        ) : (
          <>
            <img
              src={activeHero.mediaUrl}
              loading="eager"
              fetchPriority="high"
              alt={activeHero.title}
              className="home-hero__image absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
            <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />

            <div className="absolute inset-0 flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-16 lg:px-24 z-10">
              <div className="max-w-4xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                    <Sparkles size={12} className="text-blue-400" />
                    French Embassy Fund (FEF)
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.05] tracking-tight">
                  {activeHero.title}
                </h1>

                <p className="text-white/75 mt-5 max-w-2xl text-base md:text-lg leading-relaxed font-light">
                  {activeHero.description}
                </p>

                <div className="flex flex-wrap gap-4 mt-10">
                  <button
                    type="button"
                    onClick={scrollToGallery}
                    className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/40 transition-all"
                  >
                    See events
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={scrollToProjectGoals}
                    className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all"
                  >
                    About BAC
                    <ChevronRight size={18} className="rotate-90" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Project Goals */}
      <section
        ref={projectGoalsRef}
        className="py-12 md:py-16 px-6 bg-[#fcfaf8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Our mission"
            title="Project"
            accent="Goals"
            description="Core objectives driving the Bilingual and Competitive initiative across Nigerian universities."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {GOALS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon className="text-white" size={22} />
                    </div>
                    <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Universities */}
      <section className="py-12 md:py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="National network"
            title="Partner"
            accent="Universities"
            description="Explore the network of institutions participating in the French Embassy Fund project across Nigeria."
          />

          <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-900/5 bg-white p-2 md:p-3">
            <NigeriaMap />
          </div>
        </div>
      </section>

      {/* Evaluation Portal */}
      <section className="py-12 md:py-16 px-6 bg-[#fcfaf8]">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-red-600 via-red-700 to-red-800 text-white shadow-xl shadow-red-900/20 p-8 md:p-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/15 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shrink-0">
                  <Target size={36} className="text-white" />
                </div>
                <div className="max-w-lg">
                  <span className="inline-flex px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[10px] font-bold uppercase tracking-widest mb-3">
                    Official portal
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3">
                    Evaluation Form
                  </h2>
                  <p className="text-red-50/90 text-base md:text-lg leading-relaxed">
                    Access the official evaluation portal for faculty and students.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRedirect}
                className="group shrink-0 inline-flex items-center gap-3 bg-white text-red-600 px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg hover:bg-red-50 transition-all active:scale-95"
              >
                Access portal
                <ExternalLink size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Event Gallery */}
      <section ref={galleryRef} className="py-12 md:py-16 px-6 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Event visuals"
            title="Digital Resource"
            accent="Centers"
            description="A visual journey through our latest French Embassy Fund workshops and events across Nigeria."
          />

          {loadingGallery ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-4/5 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : currentGalleryItems.length === 0 ? (
            <div className="text-center py-6 text-slate-400 italic">
              No event images available yet.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {currentGalleryItems.map((img) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setSelectedImg(img.coverImage)}
                    className="group relative aspect-4/5 overflow-hidden rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <img
                      src={img.coverImage}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      alt={img.title}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 text-white backdrop-blur-md border border-white/20">
                      <ImageIcon size={12} />
                      {img.category}
                    </span>
                    <div className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/15 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={18} className="text-white" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-6">
                      <h3 className="text-white font-serif font-bold text-lg leading-tight line-clamp-2">
                        {img.title.replace(/\s*-\s*bac\b.*/i, "")}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                  <button
                    type="button"
                    aria-label="Previous page"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-12 h-12 rounded-full border border-slate-200 bg-white disabled:opacity-30 hover:bg-slate-50 transition-colors flex items-center justify-center shadow-sm"
                  >
                    <ChevronLeft size={22} className="text-slate-600" />
                  </button>
                  <span className="text-sm font-semibold text-slate-600 tabular-nums">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Next page"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-12 h-12 rounded-full border border-slate-200 bg-white disabled:opacity-30 hover:bg-slate-50 transition-colors flex items-center justify-center shadow-sm"
                  >
                    <ChevronRight size={22} className="text-slate-600" />
                  </button>
                </div>
              )}
            </>
          )}


          <div className="py-12 md:py-16 px-6 bg-white scroll-mt-20">
            {/* the header */}
            <div>
              <SectionHeader
                badge="Bac 2.0"
                title="Technical personnel "
                accent="training"
                description="Highlights from the technical personnel training in Abuja, where participants gained hands-on experience with the project's digital resources and tools."
              />
            </div>
            {/* the gallery and content */}

            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {
                  FefBac.map((bac, i) => (
                    <div
                      key={bac.img}
                      className={`${
                        i % 7 === 0 || i % 7 === 6 ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="relative w-full h-full overflow-hidden rounded-2xl group">
                        <img
                          src={bac.img}
                          // alt={bac.content}
                          loading="lazy"
                          className="w-full h-64 md:h-80 object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                        {/* dark overlay */}
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500" />
                        {/* expand button, shows on hover */}
                        <button
                          type="button"
                          aria-label="Expand image"
                          onClick={() => setSelectedImg(bac.img)}
                          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/15 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/30 transition-all duration-300"
                        >
                          <Maximize2 size={18} className="text-white" />
                        </button>
                        {/* content on each card
                        <h3 className="absolute bottom-4 left-5 right-5 text-xl font-bold text-white">
                          {bac.content}
                        </h3> */}
                      </div>
                      {/* <div className="w-full md:w-1/2">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{bac.content}</h3>
                        <p className="text-slate-600">{bac.description}</p>
                      </div> */}
                    </div>
                  ))
                }
              
            </div>
          </div>
          </div>

          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/20 transition-all active:scale-95 cursor-pointer"
            >
              Back to home
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BAC;