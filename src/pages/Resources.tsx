import {
  Library,
  ExternalLink,
  CalendarDays,
  Trophy,
  BookOpen,
  Link2,
  ArrowRight,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import img1 from "../assets/img/_A1A4786.jpg"

// --- Interfaces ---
interface Celebration {
  id: number;
  title: string;
  slug: string;
  content: string;
  celebrationImage?: string;
  eventDate?: string;
  externalUrl?: string;
  status: 'draft' | 'published';
  celebrationType: 'Celebrations' | 'Achievements';
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

interface GalleryHero {
  title: string;
  description: string;
  mediaUrl: string;
}

interface StrapiAttributes extends Partial<GalleryHero> {
  purpose?: string;
  subPurpose?: string;
}

interface StrapiItem {
  id: number;
  attributes?: StrapiAttributes;
  title?: string;
  description?: string;
  mediaUrl?: string;
  purpose?: string;
  subPurpose?: string;
}

interface StrapiResponse {
  data: StrapiItem[];
}

const MOCK_HERO: GalleryHero = {
  title: "Education Resources",
  description: "Learn more about the French language, and other resources for teachers and students' development.",
  mediaUrl: img1
};

const RESOURCE_CARDS = [
  {
    title: "Pedagogical Worksheets",
    subtitle: "Classroom ready",
    description: "Structured exercises for Children, Adolescents & Adults across A1 to B2 levels.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format",
    dot: "bg-blue-500",
    subtitleClass: "text-sky-300",
    icon: BookOpen,
    action: { type: "route" as const, to: "/worksheet" },
    cta: "Browse worksheets",
  },
  {
    title: "External Resource Links",
    subtitle: "Curated collection",
    description: "Hand-picked pedagogical links, references, and digital tools from trusted sources.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format",
    dot: "bg-red-500",
    subtitleClass: "text-orange-300",
    icon: Link2,
    action: { type: "route" as const, to: "/links" },
    cta: "View all links",
  },
  {
    title: "IfClasse Portal",
    subtitle: "PDF library",
    description: "Explore the Institut français pedagogical portal with professional teaching materials.",
    image: img1,
    dot: "bg-teal-400",
    subtitleClass: "text-teal-300",
    icon: Library,
    action: { type: "external" as const, to: "http://ifclasse.institutfrancais.com/" },
    cta: "Visit portal",
  },
] as const;

const HIGHLIGHTS = [
  { label: "Worksheets A1–B2", icon: GraduationCap },
  { label: "Teachers Hall of Fame", icon: Trophy },
  { label: "Events & celebrations", icon: CalendarDays },
  { label: "Digital pedagogy", icon: BookOpen },
] as const;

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

function Pedagogies() {
  const navigate = useNavigate();

  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [heroData, setHeroData] = useState<GalleryHero | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      try {
        const [heroRes, celebRes] = await Promise.all([
          fetch(`${CLIENT_KEY}/api/galleries`),
          fetch(`${CLIENT_KEY}/api/celebrations`),
        ]);

        const heroes: StrapiResponse = await heroRes.json();
        const celebData = await celebRes.json();

        const sortedCelebs = (celebData.data || celebData).sort(
          (a: Celebration, b: Celebration) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
        setCelebrations(sortedCelebs);

        const heroArray = Array.isArray(heroes)
          ? (heroes as unknown as StrapiItem[])
          : heroes.data || [];

        const hero = heroArray.find((item: StrapiItem) => {
          const attr = item.attributes || item;
          return (
            attr.purpose?.toLowerCase().trim() === "other page" &&
            attr.subPurpose?.toLowerCase().trim() === "resources"
          );
        });

        setHeroData(hero ? ((hero.attributes || hero) as GalleryHero) : MOCK_HERO);
      } catch (err) {
        console.error("Failed to fetch data, showing mock hero:", err);
        setHeroData(MOCK_HERO);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, [CLIENT_KEY]);

  const achievements = celebrations.filter(c => c.celebrationType === "Achievements");
  const upcomingEvents = celebrations.filter(c => c.celebrationType === "Celebrations");

  const handleCardClick = (action: (typeof RESOURCE_CARDS)[number]["action"]) => {
    if (action.type === "external") {
      window.open(action.to, "_blank", "noopener,noreferrer");
      return;
    }
    navigate(action.to);
  };

  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen relative">

      {/* Hero */}
      <div className="home-hero relative w-full h-[100dvh] min-h-[600px] overflow-hidden bg-slate-950">
        {loading && !heroData ? (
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
              src={heroData?.mediaUrl || MOCK_HERO.mediaUrl}
              alt={heroData?.title || MOCK_HERO.title}
              loading="eager"
              fetchPriority="high"
              className="home-hero__image absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
            <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />

            <div className="absolute inset-0 flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-16 lg:px-24 z-10">
              <div className="max-w-4xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                    <Library size={14} className="text-blue-400" />
                    Resources Library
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
          </>
        )}
      </div>

      <div className="py-12 md:py-16 px-6 max-w-7xl mx-auto">

        {/* Resource cards */}
        <SectionHeader
          badge="Explore"
          title="Teaching"
          accent="Resources"
          description="Worksheets, curated links, and the IfClasse pedagogical portal — everything educators need in one place."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10">
          {RESOURCE_CARDS.map((item) => {
            const Icon = item.icon;
            const isExternal = item.action.type === "external";

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => handleCardClick(item.action)}
                className="group relative text-left overflow-hidden rounded-2xl min-h-[320px] border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/55 to-slate-900/20" />

                <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7">
                  <div className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border bg-white/15 text-white border-white/20">
                    <Icon size={12} />
                    {isExternal ? "External" : "On platform"}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs font-bold tracking-[0.2em] uppercase ${item.subtitleClass}`}>
                        {item.subtitle}
                      </span>
                      <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/75 text-sm leading-relaxed">{item.description}</p>
                    <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.cta}
                      {isExternal ? (
                        <ExternalLink size={14} />
                      ) : (
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      )}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16 md:mb-20">
          {HIGHLIGHTS.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 text-slate-600 text-sm font-medium shadow-sm"
            >
              <Icon size={16} className="text-blue-600 shrink-0" />
              {label}
            </span>
          ))}
        </div>

        {/* Teachers Hall of Fame */}
        <SectionHeader
          badge="Recognition"
          title="Teachers Hall of"
          accent="Fame"
          description="Celebrating outstanding French language educators across Nigeria."
        />

        <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl shadow-slate-900/20 relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-8 items-stretch mb-16 md:mb-20 border border-slate-800">
          <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="w-full md:w-1/3 min-h-[180px] rounded-2xl overflow-hidden bg-white/5 flex items-center justify-center relative border border-white/10 shrink-0">
            {achievements[0]?.celebrationImage ? (
              <img
                src={achievements[0].celebrationImage}
                alt="Teachers Hall of Fame"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-amber-500/30">
                <Trophy size={56} />
              </div>
            )}
          </div>
          <div className="flex-1 flex flex-col relative z-10">
            <div className="flex items-center gap-4 mb-5">
              <div className="bg-amber-500/20 p-3 rounded-2xl text-amber-400 border border-amber-500/20">
                <Trophy size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold">Top educators</h3>
                <p className="text-white/50 text-sm">Recent achievements & rankings</p>
              </div>
            </div>
            <div className="space-y-3">
              {achievements.length > 0 ? (
                achievements.slice(0, 3).map((rank) => (
                  <div
                    key={rank.id}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm truncate">{rank.title}</h4>
                      <p className="text-xs text-white/50 mt-0.5">
                        {rank.eventDate ? new Date(rank.eventDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'No date'}
                      </p>
                      <p className="text-xs text-white/40 truncate line-clamp-1 mt-1">{rank.content}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-white/30 text-sm italic rounded-2xl border border-dashed border-white/10">
                  No rankings available yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Events */}
        <SectionHeader
          badge="Calendar"
          title="Upcoming"
          accent="Events"
          description="Special celebrations and events in the French language education community."
        />

        <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-lg shadow-slate-900/5 flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
          <div className="w-full md:w-1/3 min-h-[180px] rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center relative shrink-0">
            {upcomingEvents[0]?.celebrationImage ? (
              <img
                src={upcomingEvents[0].celebrationImage}
                alt="Upcoming events"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-red-200">
                <CalendarDays size={56} />
              </div>
            )}
          </div>
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-4 mb-5">
              <div className="bg-red-50 p-3 rounded-2xl text-red-600 border border-red-100">
                <CalendarDays size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">Celebrations calendar</h3>
                <p className="text-slate-500 text-sm">Upcoming & special events</p>
              </div>
            </div>
            <div className="space-y-3">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-red-200 hover:shadow-sm transition-all group flex items-center justify-between gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-slate-800 truncate">{event.title}</h4>
                      <p className="text-[10px] font-semibold text-red-600 uppercase tracking-wide mt-1">
                        {event.eventDate
                          ? new Date(event.eventDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
                          : "Special event"}
                      </p>
                      <p className="text-xs text-slate-500 truncate line-clamp-1 mt-1">{event.content}</p>
                    </div>
                    {event.externalUrl && (
                      <a
                        href={event.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${event.title}`}
                        className="shrink-0 w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 transition-all"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-slate-400 text-sm italic rounded-2xl border border-dashed border-slate-200">
                  No events currently listed.
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Pedagogies;
