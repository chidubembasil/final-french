import {
  ArrowRight,
  BookOpen,
  Link2,
  Library,
  Trophy,
  CalendarDays,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/img/_A1A4786.jpg";

const RESOURCE_CARDS = [
  {
    title: "Pedagogical Worksheets",
    subtitle: "Classroom ready",
    description:
      "Structured exercises for Children, Adolescents & Adults across A1 to B2 levels.",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format",
    dot: "bg-blue-500",
    subtitleClass: "text-sky-300",
    icon: BookOpen,
    action: { type: "route" as const, to: "/worksheet" },
    cta: "Browse worksheets",
  },
  {
    title: "External Resource Links",
    subtitle: "Curated collection",
    description:
      "Hand-picked pedagogical links, references, and digital tools from trusted sources.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format",
    dot: "bg-red-500",
    subtitleClass: "text-orange-300",
    icon: Link2,
    action: { type: "route" as const, to: "/links" },
    cta: "View all links",
  },
  {
    title: "IfClasse Portal",
    subtitle: "PDF library",
    description:
      "Explore the Institut français pedagogical portal with professional teaching materials.",
    image: heroImg,
    dot: "bg-teal-400",
    subtitleClass: "text-teal-300",
    icon: Library,
    action: {
      type: "external" as const,
      to: "http://ifclasse.institutfrancais.com/",
    },
    cta: "Visit portal",
  },
] as const;

const HIGHLIGHTS = [
  { label: "Worksheets A1–B2", icon: GraduationCap },
  { label: "Teachers Hall of Fame", icon: Trophy },
  { label: "Events & celebrations", icon: CalendarDays },
  { label: "Digital pedagogy", icon: BookOpen },
] as const;

export default function ResourceHero() {
  const navigate = useNavigate();

  const handleCardClick = (action: (typeof RESOURCE_CARDS)[number]["action"]) => {
    if (action.type === "external") {
      window.open(action.to, "_blank", "noopener,noreferrer");
      return;
    }
    navigate(action.to);
  };

  return (
    <section className="py-12 md:py-16 px-6 bg-[#fcfaf8]" id="resource">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
            <BookOpen size={14} />
            Tools for educators
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
            Teaching <span className="text-blue-700">Resources</span>
          </h2>
          <p className="mt-5 text-gray-600 text-lg leading-relaxed">
            Find teaching resources, classroom activities, training opportunities, digital tools,
            and professional development content for French language educators.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="w-10 h-1 rounded-full bg-blue-700" />
            <span className="w-10 h-1 rounded-full bg-gray-200" />
            <span className="w-10 h-1 rounded-full bg-red-600" />
          </div>
        </div>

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
                  <div
                    className={`self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border bg-white/15 text-white border-white/20`}
                  >
                    <Icon size={12} />
                    {isExternal ? "External" : "On platform"}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-bold tracking-[0.2em] uppercase ${item.subtitleClass}`}
                      >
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
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      )}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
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

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate("/resource")}
            className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/20 transition-all active:scale-95"
          >
            Explore all resources
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
