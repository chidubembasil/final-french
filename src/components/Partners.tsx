import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import InstitutFrancais from "../assets/img/institut.jpg";
import AllianceFrancaise from "../assets/img/alliance.jpg";
import TedPrime from "../assets/img/images.png";
import UFTAN from "../assets/img/uftan.jpeg";
import UniCaen from "../assets/img/UNICAEN_logo.jpg";
import TV5Monde from "../assets/img/tv5.jpeg";
import FranceEducation from "../assets/img/fef.jpg";
import FrenchBusiness from "../assets/img/image1.png";
import embassyLogo from "../assets/img/ambassade de france.png";
import CCIFranceNigeria from "../assets/img/cci-france-nigeria.jpeg"

const partners = [
  { name: "France Éducation International", logo: FranceEducation },
  { name: "Institut Français Nigeria", logo: InstitutFrancais },
  { name: "Alliance Française Nigeria", logo: AllianceFrancaise },
  { name: "TedPrime", logo: TedPrime },
  { name: "UFTAN Nigeria", logo: UFTAN },
  { name: "Université Caen Normandie", logo: UniCaen },
  { name: "Maison TV5 Monde Lagos", logo: TV5Monde },
  { name: "Le Français des Affaires", logo: FrenchBusiness },
  { name: "Franco-Nigerian Chamber of Commerce & Industry", logo: CCIFranceNigeria },
] as const;

const cardReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function PartnersSection() {
  return (
    <section className="py-12 md:py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-5">
            <Handshake size={14} />
            Collaboration
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
            Our Strategic <span className="text-red-600">Partners</span>
          </h2>
          <p className="mt-5 text-gray-600 text-lg leading-relaxed">
            We are supported by a network of international institutional, academic, and
            technical leaders committed to Nigerian excellence in French language education.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="w-10 h-1 rounded-full bg-blue-700" />
            <span className="w-10 h-1 rounded-full bg-gray-200" />
            <span className="w-10 h-1 rounded-full bg-red-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={cardReveal}
              whileHover={{ y: -4 }}
              className="group flex flex-col items-center justify-center bg-[#fcfaf8] rounded-2xl border border-slate-100 p-5 md:p-7 shadow-sm shadow-slate-900/5 hover:shadow-lg hover:shadow-slate-900/10 hover:border-slate-200 transition-all duration-300 min-h-[150px] md:min-h-[170px]"
            >
              <div className="flex-1 flex items-center justify-center w-full">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12 md:max-h-16 w-auto max-w-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-[10px] md:text-xs font-semibold text-slate-500 text-center uppercase tracking-wide leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors">
                {partner.name}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-700 via-blue-800 to-slate-900 p-8 md:p-10 text-white shadow-xl shadow-blue-900/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-center">
            <div className="shrink-0 flex items-center gap-4">
              <div className="bg-white rounded-2xl p-3 shadow-lg">
                <img
                  src={embassyLogo}
                  alt="Embassy of France in Nigeria"
                  className="w-14 h-14 md:w-16 md:h-16 object-contain"
                />
              </div>
            </div>

            <div className="text-center md:text-left flex-1">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[10px] font-bold uppercase tracking-widest mb-4">
                Project Funder
              </span>
              <p className="text-sm md:text-base text-blue-50 leading-relaxed">
                This initiative is led by the{" "}
                <strong className="text-white font-semibold">Embassy of France in Nigeria</strong>{" "}
                and funded through the{" "}
                <strong className="text-white font-semibold">French Embassy Fund (FEF)</strong> of
                the French Ministry for Europe and Foreign Affairs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
