import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import { useState, useEffect } from "react";

import "swiper/css";
import "swiper/css/bundle";
import "swiper/css/effect-fade";

import GalleryHero from "../components/Gallery-Hero";
import PodcastHero from "../components/PodcastHero";
import NewsHero from "../components/NewsHero";
import ResourceHero from "../components/ResourcesHero";
import AboutUs from "../components/About";
import BACSection from "../components/BacHero";
import InteractiveActivities from "../components/ActiHero";
import PartnersSection from "../components/Partners";
import img1 from "../assets/img/BAC.jpg";
import img2 from "../assets/img/Atoile.jpg";
import img3 from "../assets/img/_A1A4779.jpg";

interface GalleryItem {
    id: number;
    title: string;
    description: string;
    mediaUrl: string;
    purpose: string;
    subPurpose: string;
}

interface RawGalleryResponse {
    id: number;
    attributes?: Omit<GalleryItem, "id">;
    title?: string;
    description?: string;
    mediaUrl?: string;
    purpose?: string;
    subPurpose?: string;
}

const MOCK_SLIDER_DATA: GalleryItem[] = [
    {
        id: 101,
        title: "Atoile",
        description:
            "Atoile Micro Naija is giving teachers and lovers of the French language and culture the platform for personal development and to express themselves.",
        mediaUrl: img2,
        purpose: "homepage image",
        subPurpose: "atoile",
    },
    {
        id: 102,
        title: "Bilingual and Competitive",
        description:
            "The Bilingual and Competitive (BAC) is a project of the French Embassy Fund to promote French language in Nigerian Universities across the Six geo-political zones.",
        mediaUrl: img3,
        purpose: "homepage image",
        subPurpose: "bac",
    },
    {
        id: 103,
        title: "French Embassy Fund",
        description:
            "The French Embassy Fund (FEF) is a program that aims to promote French language and culture in Nigeria and beyond.",
        mediaUrl: img1,
        purpose: "homepage image",
        subPurpose: "fef",
    },
];

const INITIATIVES = [
    {
        id: "bac",
        label: "BAC",
        title: "Bilingual & Competitive",
        description: "University programmes across Nigeria's six geo-political zones.",
        accent: "from-blue-600 to-blue-800",
        dot: "bg-blue-500",
    },
    {
        id: "activities",
        label: "À toi le micro",
        title: "Learn French",
        description: "Interactive activities for teachers and language enthusiasts.",
        accent: "from-red-600 to-red-800",
        dot: "bg-red-500",
    },
    {
        id: "resource",
        label: "FEF",
        title: "For Teachers",
        description: "Pedagogical resources and professional development tools.",
        accent: "from-slate-700 to-slate-900",
        dot: "bg-slate-400",
    },
] as const;

const sectionReveal = {
    hidden: { opacity: 0, y: 48 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
};

function getBadgeLabel(subPurpose: string) {
    const lower = subPurpose?.toLowerCase().trim();
    if (lower === "fef") return "French Embassy Fund";
    if (lower === "atoile") return "À toi le micro Naija";
    if (lower === "bac") return "Bilingual & Competitive";
    return "French in Nigeria";
}

export default function Home() {
    const [sliderItems, setSliderItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);
    const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

    useEffect(() => {
        const fetchSliderData = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(`${CLIENT_KEY}/api/galleries`);

                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

                const data = await response.json();
                const rawData: RawGalleryResponse[] = Array.isArray(data) ? data : data.data || [];

                const filtered = rawData
                    .map(
                        (item: RawGalleryResponse) =>
                            ({
                                id: item.id,
                                ...(item.attributes || item),
                            }) as GalleryItem
                    )
                    .filter(
                        (item: GalleryItem) => item.purpose?.toLowerCase().trim() === "homepage image"
                    );

                if (filtered.length > 0) {
                    setSliderItems(filtered);
                } else {
                    setSliderItems(MOCK_SLIDER_DATA);
                }
            } catch (err) {
                console.error("Error fetching gallery data, loading mock data instead:", err);
                setError("Using offline data");
                setSliderItems(MOCK_SLIDER_DATA);
            } finally {
                setLoading(false);
            }
        };
        fetchSliderData();
    }, [CLIENT_KEY]);

    const scrollToSection = (subPurpose: string) => {
        const lower = subPurpose?.toLowerCase().trim();
        let targetId = "about";

        if (lower === "fef") targetId = "resource";
        else if (lower === "atoile") targetId = "activities";
        else if (lower === "bac") targetId = "bac";

        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const scrollToAbout = () => {
        document.getElementById("about-text")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    if (loading) {
        return (
            <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-950 gap-6">
                <div className="relative">
                    <div className="w-14 h-14 rounded-full border-2 border-white/10" />
                    <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-blue-500 border-r-red-500 animate-spin" />
                </div>
                <p className="text-white/40 text-sm font-medium tracking-[0.25em] uppercase">
                    Loading experience
                </p>
            </div>
        );
    }

    return (
        <main className="w-full h-fit bg-slate-50 scroll-smooth">
            {error && <span className="hidden">{error}</span>}

            {/* ── Hero ── */}
            <div
                id="slider"
                className="home-hero relative w-full h-dvh min-h-[600px] overflow-hidden bg-slate-950"
            >
                {sliderItems.length > 0 ? (
                    <>
                    <Swiper
                        key={`home-swiper-${sliderItems.length}`}
                        modules={[Autoplay, Pagination, EffectFade]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        autoplay={{ delay: 7000, disableOnInteraction: false }}
                        loop={sliderItems.length > 1}
                        slidesPerView={1}
                        speed={1200}
                        pagination={{ clickable: true }}
                        onSwiper={setSwiperRef}
                        className="home-hero-swiper h-full w-full"
                    >
                        {sliderItems.map((item, index) => (
                            <SwiperSlide key={`slide-${item.id}-${index}`}>
                                <div className="relative w-full h-full">
                                    <img
                                        src={item.mediaUrl}
                                        loading="eager"
                                        fetchPriority="high"
                                        alt={item.title}
                                        className="home-hero__image absolute inset-0 w-full h-full object-cover"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/50 to-slate-900/20 z-1" />
                                    <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-transparent to-transparent z-2" />
                                    <div className="home-hero__accent absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-blue-600/10 to-transparent z-3 pointer-events-none" />

                                    <div className="absolute inset-0 flex flex-col justify-end pb-28 md:pb-32 px-6 md:px-16 lg:px-24 z-10">
                                        <motion.div
                                            initial={{ opacity: 0, y: 40 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                                            className="max-w-3xl"
                                        >
                                            <div className="flex items-center gap-3 mb-6">
                                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase">
                                                    <Sparkles size={12} className="text-blue-400" />
                                                    {getBadgeLabel(item.subPurpose)}
                                                </span>
                                                <span className="hidden sm:block h-px flex-1 max-w-24 bg-linear-to-r from-white/30 to-transparent" />
                                            </div>

                                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.05] tracking-tight">
                                                {item.title}
                                            </h1>

                                            <p className="text-white/75 mt-5 max-w-xl text-base md:text-lg leading-relaxed font-light">
                                                {item.description}
                                            </p>

                                            <div className="flex flex-wrap gap-4 mt-10">
                                                <motion.button
                                                    whileHover={{ scale: 1.03 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    onClick={() => scrollToSection(item.subPurpose)}
                                                    className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/40 transition-all duration-300"
                                                >
                                                    Get Started
                                                    <ArrowRight
                                                        size={18}
                                                        className="transition-transform group-hover:translate-x-1"
                                                    />
                                                </motion.button>

                                                <motion.button
                                                    whileHover={{ scale: 1.03 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    onClick={scrollToAbout}
                                                    className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all duration-300"
                                                >
                                                    Learn More
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {sliderItems.length > 1 && (
                        <>
                            <button
                                type="button"
                                aria-label="Previous slide"
                                onClick={() => swiperRef?.slidePrev()}
                                className="home-hero__nav home-hero__nav--prev"
                            >
                                <ChevronLeft size={22} strokeWidth={2.5} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next slide"
                                onClick={() => swiperRef?.slideNext()}
                                className="home-hero__nav home-hero__nav--next"
                            >
                                <ChevronRight size={22} strokeWidth={2.5} />
                            </button>
                        </>
                    )}
                    </>
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40 italic">
                        No homepage images found.
                    </div>
                )}

                <button
                    type="button"
                    onClick={scrollToAbout}
                    aria-label="Scroll to content"
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors group"
                >
                    <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">Explore</span>
                    <ChevronDown
                        size={22}
                        className="animate-bounce group-hover:text-white transition-colors"
                    />
                </button>
            </div>

            {/* ── Initiative quick-nav ── */}
            <section className="relative -mt-16 z-30 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                        {INITIATIVES.map((item, i) => (
                            <motion.button
                                key={item.id}
                                type="button"
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                onClick={() => {
                                    document
                                        .getElementById(item.id)
                                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                                }}
                                className="group text-left bg-white rounded-2xl p-6 md:p-7 shadow-xl shadow-slate-900/5 border border-slate-100 hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span
                                        className={`text-[10px] font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-linear-to-r ${item.accent}`}
                                    >
                                        {item.label}
                                    </span>
                                    <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                                </div>
                                <h3 className="text-lg font-serif font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                                    {item.description}
                                </p>
                                <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Discover
                                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Page sections ── */}
            <div className="flex flex-col w-full mt-12 md:mt-16">
                <motion.section
                    id="about"
                    className="scroll-mt-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <AboutUs />
                </motion.section>

                <div className="home-section-divider" aria-hidden />

                <motion.section
                    id="bac"
                    className="scroll-mt-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <BACSection />
                </motion.section>

                <div className="home-section-divider" aria-hidden />

                <motion.section
                    id="activities"
                    className="scroll-mt-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <InteractiveActivities />
                </motion.section>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <PodcastHero />
                </motion.div>

                <div className="home-section-divider" aria-hidden />

                <motion.section
                    id="resource"
                    className="scroll-mt-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <ResourceHero />
                </motion.section>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <NewsHero />
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <GalleryHero />
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={sectionReveal}
                >
                    <PartnersSection />
                </motion.div>
            </div>
        </main>
    );
}
