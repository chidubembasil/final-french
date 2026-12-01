import { GraduationCap, Building2, Globe2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BACSection() {
  const navigate = useNavigate();
  const pillars = [
    {
      title: "Master's Programme",
      desc: "Developing 'French for Specific Purposes' curricula aligned with business, diplomacy, healthcare, and technology.",
      icon: GraduationCap,
      accent: "from-blue-600 to-blue-800",
      dot: "bg-blue-500",
      iconBg: "bg-gradient-to-br from-blue-600 to-blue-700",
    },
    {
      title: "Resource Centres",
      desc: "Establishing employability hubs in Gold and Silver level universities with digital tools and teacher training.",
      icon: Building2,
      accent: "from-red-600 to-red-800",
      dot: "bg-red-500",
      iconBg: "bg-gradient-to-br from-red-600 to-red-700",
    },
    {
      title: "Global Mobility",
      desc: "Positioning French as an economic asset to reduce youth unemployment and open international opportunities.",
      icon: Globe2,
      accent: "from-slate-700 to-slate-900",
      dot: "bg-slate-400",
      iconBg: "bg-gradient-to-br from-slate-700 to-slate-900",
    },
  ];

  const universities = {
    gold: [
      "UNIABUJA", "RSU", "KASU", "UNILORIN", "LASU",
      "OAU", "MAAUN", "UNIZIK", "UNIMAID", "LCU", "MOUAU",
    ],
    silver: [
      "UNISOK", "ABU", "EBSU", "UI",
      "OOU", "ACHIEVERS", "UNILAG", "UNN", "UNIPORT", "UNICAL", "UDUS",
    ],
  };

  return (
    <section className="py-12 md:py-16 bg-[#fcfaf8]" id="bac">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-12 gap-5">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-5">
              FEF Initiative • Embassy of France
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              Bilingual & <span className="text-red-600">Competitive</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed text-justify">
              Explore the FEF Bilingual and Competitive project and discover initiatives designed to strengthen employability, professional French skills, innovation, and academic opportunities for Nigerian students.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 ${pillar.iconBg} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="text-white" size={22} />
                  </div>
                  <span className={`w-2 h-2 rounded-full ${pillar.dot}`} />
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-3">
                  {pillar.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed text-justify">
                  {pillar.desc}
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-transparent bg-clip-text bg-linear-to-r ${pillar.accent} opacity-0 group-hover:opacity-100 transition-opacity`}
                >
                  Learn more
                  <ArrowRight size={14} className="text-blue-600 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-linear-to-br from-blue-700 to-blue-900 rounded-3xl p-8 md:p-10 text-white overflow-hidden relative shadow-xl shadow-blue-900/20">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-serif font-bold mb-5">Participating Universities</h3>
              <p className="text-blue-100 mb-6 text-justify leading-relaxed">
                The Bilingual and Competitive project provides multi-level support to strengthen French departments
                and establish Resource and Employability Centres across Nigeria.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold border border-white/15">
                  DELF/DALF Certifications
                </span>
                <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold border border-white/15">
                  Industry Links
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 hover:bg-white/15 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="font-bold uppercase text-xs tracking-widest text-yellow-400">
                    Gold Level
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {universities.gold.map((uni) => (
                    <span
                      key={uni}
                      className="text-[10px] font-bold bg-white/10 px-2.5 py-1 rounded-lg border border-white/10"
                    >
                      {uni}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 hover:bg-white/15 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="font-bold uppercase text-xs tracking-widest text-slate-300">
                    Silver Level
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {universities.silver.map((uni) => (
                    <span
                      key={uni}
                      className="text-[10px] font-bold bg-white/10 px-2.5 py-1 rounded-lg border border-white/10"
                    >
                      {uni}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Building2 className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 rotate-12 pointer-events-none" />
        </div>
      </div>

      <div className="w-full flex justify-center items-center mt-10">
        <button
          type="button"
          onClick={() => navigate("/bac")}
          className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/20 transition-all active:scale-95"
        >
          Explore BAC
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
        </button>
      </div>
    </section>
  );
}
