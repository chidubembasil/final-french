import { Sparkles, ArrowRight, Camera, ImageIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import fallback1 from "../assets/img/_A1A4699.jpg";
import fallback2 from "../assets/img/_A1A4779.jpg";
import fallback3 from "../assets/img/BAC.jpg";
import fallback4 from "../assets/img/Atoile.jpg";

interface GalleryItem {
  id: string | number;
  mediaUrl: string;
  title: string;
  description?: string;
  purpose?: string;
}

interface RawGalleryResponse {
  id: number;
  attributes?: Omit<GalleryItem, "id">;
  mediaUrl?: string;
  title?: string;
  description?: string;
  purpose?: string;
}

const FALLBACK_IMAGES = [fallback1, fallback2, fallback3, fallback4];

const MOCK_GALLERY: GalleryItem[] = [
  {
    id: "mock-1",
    title: "French Embassy Events",
    description: "Cultural programmes and community gatherings across Nigeria.",
    mediaUrl: fallback1,
    purpose: "gallery",
  },
  {
    id: "mock-2",
    title: "University Outreach",
    description: "BAC initiatives connecting students with French language opportunities.",
    mediaUrl: fallback2,
    purpose: "gallery",
  },
  {
    id: "mock-3",
    title: "Bilingual & Competitive",
    description: "Highlights from the Bilingual and Competitive project.",
    mediaUrl: fallback3,
    purpose: "gallery",
  },
  {
    id: "mock-4",
    title: "À toi le micro Naija",
    description: "Moments from our digital French language platform.",
    mediaUrl: fallback4,
    purpose: "gallery",
  },
];

const EXCLUDED_PURPOSES = new Set([
  "other page",
  "homepage image",
  "regular image",
]);

function normalizeGalleryItem(item: RawGalleryResponse): GalleryItem {
  const data = item.attributes || item;
  return {
    id: item.id,
    mediaUrl: data.mediaUrl || "",
    title: data.title || "Gallery highlight",
    description: data.description,
    purpose: data.purpose,
  };
}

function isDisplayableGalleryItem(item: GalleryItem) {
  const purpose = item.purpose?.toLowerCase().trim() || "";
  return Boolean(item.mediaUrl) && !EXCLUDED_PURPOSES.has(purpose);
}

function GalleryTile({
  item,
  index,
  featured,
  onClick,
}: {
  item: GalleryItem;
  index: number;
  featured?: boolean;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const src = imgError ? FALLBACK_IMAGES[index % FALLBACK_IMAGES.length] : item.mediaUrl;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300 text-left ${
        featured ? "col-span-2 row-span-2 min-h-[260px] sm:min-h-0" : "min-h-[180px] sm:min-h-0"
      }`}
    >
      <img
        src={src}
        alt={item.title}
        loading="lazy"
        onError={() => setImgError(true)}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
      <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 text-white backdrop-blur-md border border-white/20">
        <ImageIcon size={12} />
        Gallery
      </div>
      <div className={`relative z-10 flex h-full flex-col justify-end ${featured ? "p-6 md:p-8" : "p-4 md:p-5"}`}>
        <h3 className={`font-serif font-bold text-white leading-tight ${featured ? "text-2xl md:text-3xl" : "text-base md:text-lg"}`}>
          {item.title}
        </h3>
        {item.description && (
          <p
            className={`text-white/75 mt-2 leading-relaxed ${
              featured ? "text-sm line-clamp-2 max-w-md" : "text-xs line-clamp-2"
            }`}
          >
            {item.description}
          </p>
        )}
        <span className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
          View in gallery
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </button>
  );
}

export default function GalleryHero() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY || "";

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const baseUrl = CLIENT_KEY.replace(/\/$/, "");
        const response = await fetch(`${baseUrl}/api/galleries`);

        if (!response.ok) throw new Error("Failed to fetch galleries");

        const data = await response.json();
        const rawData: RawGalleryResponse[] = Array.isArray(data) ? data : data?.data || [];

        const galleryItems = rawData
          .map(normalizeGalleryItem)
          .filter(isDisplayableGalleryItem)
          .slice(0, 4);

        setItems(galleryItems.length > 0 ? galleryItems : MOCK_GALLERY);
      } catch (err) {
        console.error("Gallery Hero fetch error:", err);
        setItems(MOCK_GALLERY);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleries();
  }, [CLIENT_KEY]);

  if (loading) {
    return (
      <section className="py-12 md:py-16 px-6 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 py-16">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-2 border-slate-200" />
            <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-t-blue-600 border-r-red-500 animate-spin" />
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">
            Loading gallery
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 px-6 bg-[#f9f7f4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
            <Sparkles size={14} />
            Visual documentation
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
            Gallery <span className="text-blue-700">Highlights</span>
          </h2>
          <p className="mt-5 text-gray-600 text-lg leading-relaxed">
            Explore moments from our events, university programmes, cultural initiatives, and
            French language activities across Nigeria.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="w-10 h-1 rounded-full bg-blue-700" />
            <span className="w-10 h-1 rounded-full bg-gray-200" />
            <span className="w-10 h-1 rounded-full bg-red-600" />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center pb-12 text-slate-400">
            <Camera size={40} className="mb-3 opacity-40" />
            <p className="italic">No highlights available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[200px] mb-10">
            {items.map((item, index) => (
              <GalleryTile
                key={item.id}
                item={item}
                index={index}
                featured={index === 0}
                onClick={() => navigate("/gallery")}
              />
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate("/gallery")}
            className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/20 transition-all active:scale-95"
          >
            View full gallery
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
