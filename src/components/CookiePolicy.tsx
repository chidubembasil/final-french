import { Cookie, ArrowLeft, Calendar, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LAST_UPDATED = "February 11, 2026";

export default function CookiePolicy() {
  const navigate = useNavigate();

  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen relative">

      {/* Hero */}
      <div className="home-hero relative w-full h-[55dvh] min-h-[400px] overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-linear-to-br from-blue-900/40 via-slate-950 to-red-900/30" />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent z-1" />
        <Cookie className="absolute right-[-20px] bottom-[-40px] text-white/5 w-64 h-64 md:w-80 md:h-80 -rotate-12 pointer-events-none z-0" />

        <div className="absolute inset-0 flex flex-col justify-end pb-14 md:pb-16 px-6 md:px-16 lg:px-24 z-10">
          <div className="max-w-4xl mx-auto w-full">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/80 text-xs font-semibold tracking-widest uppercase hover:bg-white/15 transition-colors"
            >
              <ArrowLeft size={14} />
              Back
            </button>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase mb-5">
              <Sparkles size={14} className="text-blue-400" />
              Legal
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-tight tracking-tight">
              Cookies Policy
            </h1>
            <div className="flex items-center gap-2 text-white/60 mt-5">
              <Calendar size={16} className="text-blue-400" />
              <p className="text-sm font-medium">Last updated: {LAST_UPDATED}</p>
            </div>
            <div className="mt-6 flex gap-2">
              <span className="w-10 h-1 rounded-full bg-blue-500" />
              <span className="w-10 h-1 rounded-full bg-white/20" />
              <span className="w-10 h-1 rounded-full bg-red-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 md:py-16 px-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5 p-6 md:p-10 lg:p-12 space-y-12">

          <section>
            <p className="text-lg leading-relaxed text-slate-600">
              Our website uses cookies and similar technologies to enhance your experience, understand user behavior,
              and provide optional marketing content. This policy explains what cookies are, how we use them, and your choices regarding them.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              1. What Are Cookies?
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Cookies are small text files stored on your device when you visit a website. They help the website remember
              your preferences and interactions, enabling a smoother and more personalized experience.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              2. Types of Cookies We Use
            </h2>

            <div className="space-y-4">
              {[
                {
                  title: "Necessary Cookies",
                  desc: "These cookies are necessary for the basic functioning of the app, like ensuring secure access.",
                  badge: "Required",
                  badgeClass: "bg-blue-50 text-blue-700 border-blue-100",
                },
                {
                  title: "Analytics Cookies",
                  desc: "These cookies help us understand how users interact with our app. For example, we use Google Analytics to track page views.",
                  badge: "Analytics",
                  badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
                },
                {
                  title: "Marketing Cookies (Optional)",
                  desc: "These cookies track your activity to deliver personalized marketing content. You can choose to reject these.",
                  badge: "Optional",
                  badgeClass: "bg-amber-50 text-amber-700 border-amber-100",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-slate-200 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              3. How We Use Cookies
            </h2>
            <ul className="space-y-3">
              {[
                "Ensure the app functions correctly.",
                "Analyze app usage to improve performance and user experience.",
                "Deliver optional marketing content tailored to your interests.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              4. Third-Party Cookies
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our website may use cookies from third-party services like Google Analytics. These are subject to their own policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              5. Your Cookie Choices
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You can manage or disable cookies via browser settings. Note that disabling some may affect functionality.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              6. Updates to This Policy
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may update this policy. The latest version will always be available on this page.
            </p>
          </section>

          <section className="pt-8 border-t border-slate-100">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">Contact Us</h2>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              If you have any questions about our use of cookies, please contact us at:
            </p>
            <div className="inline-flex flex-col gap-1 p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</span>
              <a
                href="mailto:admin@atoilemicronaija.com"
                className="text-lg font-semibold text-slate-900 hover:text-blue-700 transition-colors"
              >
                admin@atoilemicronaija.com
              </a>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
