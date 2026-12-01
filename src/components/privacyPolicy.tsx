import { Clock, ArrowRight, Shield, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const LAST_UPDATED = "29 April, 2026";

export default function PrivacyPolicy() {
  return (
    <main className="bg-slate-50 scroll-smooth min-h-screen relative">

      {/* Hero */}
      <div className="home-hero relative w-full h-[55dvh] min-h-[400px] overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-linear-to-br from-blue-900/40 via-slate-950 to-red-900/30" />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent z-1" />

        <div className="absolute inset-0 flex flex-col justify-end pb-14 md:pb-16 px-6 md:px-16 lg:px-24 z-10">
          <div className="max-w-4xl mx-auto w-full text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase mb-5">
              <Sparkles size={14} className="text-blue-400" />
              Legal
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-tight tracking-tight">
              Privacy Policy
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-2 text-white/60 mt-5">
              <Clock size={16} className="text-blue-400" />
              <p className="text-sm font-medium">Last updated: {LAST_UPDATED}</p>
            </div>
            <div className="mt-6 flex justify-center md:justify-start gap-2">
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
              <strong className="text-slate-900 font-semibold">A toi Le Micro Naija</strong> (“we,” “our,” or “us”) respects your privacy.
              This Privacy Policy explains how we collect, use, and protect information when you visit our website.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              1. Information We Collect
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We only collect information that helps us improve your experience and provide optional marketing content:
            </p>

            <div className="pl-2 md:pl-4 space-y-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Usage Information</h3>
                <p className="text-sm text-slate-500 mb-3">Automatically collected when you visit the website, including:</p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm leading-relaxed">
                  <li>Internet Protocol (IP) address, device/browser type and version, operating system and platform.</li>
                  <li>Pages visited, time spent, and interactions.</li>
                  <li>
                    Cookies and similar technologies (
                    <Link to="/cookies" className="text-blue-700 font-semibold hover:underline">see our Cookies Policy</Link>
                    )
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Marketing Information</h3>
                <p className="text-sm text-slate-500 mb-3">Information collected if you interact with optional marketing content or accept marketing cookies:</p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm leading-relaxed">
                  <li>Interests and preferences</li>
                  <li>Interaction with marketing messages</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 md:p-5 rounded-2xl border border-blue-100 bg-blue-50/50 flex gap-3">
              <Shield size={20} className="text-blue-600 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Note:</span> We do not require or collect personal login or account information.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              2. How We Use Your Information
            </h2>
            <p className="text-slate-600 leading-relaxed">We use the collected information to:</p>
            <ul className="space-y-3">
              {[
                "Ensure the website functions correctly",
                "Understand how users interact with our website",
                "Improve performance and user experience",
                "Provide optional personalized marketing content",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              3. Third-Party Services
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              We may use third-party services, such as Google Analytics or advertising networks, to analyze usage and provide marketing content.
              These services may collect anonymous information as described above.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-900 border-b border-slate-100 pb-3">
              4. Cookies and Tracking
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              Our website uses cookies and similar technologies to enhance your experience, analyze traffic, and deliver optional marketing content.
            </p>
            <Link
              to="/cookies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md transition-all"
            >
              View Cookies Policy
              <ArrowRight size={14} />
            </Link>
          </section>

          <div className="space-y-10">
            {[
              { id: 5, title: "5. Your Choices", content: "You can disable or manage cookies through your browser settings, opt-out of marketing cookies at any time, or contact us with questions about how we use data." },
              { id: 6, title: "6. Data Security", content: "We implement reasonable measures to protect the information that we collect to ensure the security, integrity, confidentiality, and availability of such data. However, no method is completely secure, and we cannot guarantee absolute security." },
              { id: 7, title: "7. Children's Privacy", content: "Our website is not intended for children under 7. We do not knowingly collect personal information from children." },
              { id: 8, title: "8. Updates to This Policy", content: "We may update this Privacy Policy from time to time. The latest version will always be available on this page with the date of the last update." },
            ].map((section) => (
              <section key={section.id} className="space-y-3">
                <h2 className="text-xl font-serif font-bold text-slate-900">{section.title}</h2>
                <p className="text-slate-600 leading-relaxed text-sm">{section.content}</p>
              </section>
            ))}
          </div>

          <section className="pt-8 mt-4 border-t border-slate-100">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3">9. Contact Us</h2>
            <p className="text-slate-500 mb-6 text-sm leading-relaxed">
              If you have questions about this Privacy Policy, please feel free to reach out to our team.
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
