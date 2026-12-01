/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { X, Cookie, Shield, Settings, Sparkles } from 'lucide-react';
import { Link } from "react-router-dom";

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

const PILL_PRIMARY =
  "px-6 py-3 rounded-full font-semibold text-sm text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md shadow-blue-900/10 transition-all active:scale-95";

const PILL_SECONDARY =
  "px-6 py-3 rounded-full font-semibold text-sm text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-all";

const PILL_GHOST =
  "px-6 py-3 rounded-full font-semibold text-sm text-slate-500 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all";

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const updateGoogleConsent = (prefs: { analytics: boolean; marketing: boolean }) => {
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          'analytics_storage': prefs.analytics ? 'granted' : 'denied',
          'ad_storage': prefs.marketing ? 'granted' : 'denied',
        });
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'consent_update',
        consent_analytics: prefs.analytics,
        consent_marketing: prefs.marketing
      });
    }
  };

  const [preferences, setPreferences] = useState(() => {
    const consent = typeof window !== 'undefined' ? localStorage.getItem('cookieConsent') : null;
    if (consent) {
      try {
        const parsed = JSON.parse(consent);
        updateGoogleConsent(parsed);
        return parsed;
      } catch {
        return { necessary: true, analytics: false, marketing: false };
      }
    }
    return { necessary: true, analytics: false, marketing: false };
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      const timer = setTimeout(() => setShowBanner(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    const allAccepted = { necessary: true, analytics: true, marketing: true };
    setPreferences(allAccepted);
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    updateGoogleConsent(allAccepted);
    setShowBanner(false);
    setShowSettings(false);
  };

  const acceptNecessary = () => {
    const necessaryOnly = { necessary: true, analytics: false, marketing: false };
    setPreferences(necessaryOnly);
    localStorage.setItem('cookieConsent', JSON.stringify(necessaryOnly));
    updateGoogleConsent(necessaryOnly);
    setShowBanner(false);
    setShowSettings(false);
  };

  const savePreferences = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    updateGoogleConsent(preferences);
    setShowBanner(false);
    setShowSettings(false);
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Cookie banner */}
      <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-2xl lg:max-w-3xl z-999 animate-slide-up">
        <div className="relative bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-900/10 overflow-hidden">
          <div className="h-1 flex">
            <span className="flex-1 bg-blue-600" />
            <span className="flex-1 bg-slate-200" />
            <span className="flex-1 bg-red-600" />
          </div>

          <div className="p-5 md:p-6">
            <button
              type="button"
              aria-label="Close and accept necessary cookies"
              onClick={acceptNecessary}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center justify-center"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col sm:flex-row gap-5 pr-8">
              <div className="shrink-0 w-12 h-12 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center">
                <Cookie className="w-6 h-6 text-blue-600" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-3">
                  <Sparkles size={11} />
                  Privacy
                </div>
                <h3 className="text-lg font-serif font-bold text-slate-900 mb-2">
                  Cookie <span className="text-red-600">preferences</span>
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  We use cookies to optimize your experience. By clicking{" "}
                  <span className="font-semibold text-slate-700">Accept all</span>, you agree to our use of analytics and marketing tools.
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
                  <Link to="/privacy" className="text-blue-700 hover:text-red-600 transition-colors">
                    Privacy Policy
                  </Link>
                  <Link to="/cookies" className="text-blue-700 hover:text-red-600 transition-colors">
                    Cookie Policy
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 mt-5 pt-5 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className={`${PILL_GHOST} flex items-center justify-center gap-2 sm:flex-1`}
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button
                type="button"
                onClick={acceptNecessary}
                className={`${PILL_SECONDARY} sm:flex-1`}
              >
                Necessary only
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className={`${PILL_PRIMARY} sm:flex-1`}
              >
                Accept all
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings modal */}
      {showSettings && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-1000 flex items-center justify-center p-4"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 flex">
              <span className="flex-1 bg-blue-600" />
              <span className="flex-1 bg-slate-200" />
              <span className="flex-1 bg-red-600" />
            </div>

            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-serif font-bold text-slate-900 leading-tight">
                      Cookie settings
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">Manage your preferences</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close settings"
                  onClick={() => setShowSettings(false)}
                  className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="font-semibold text-slate-900 text-sm">Essential cookies</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-red-500 px-2.5 py-1 rounded-full">
                      Always on
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">Required for core site features and security.</p>
                </div>

                <div className="p-4 border border-slate-100 rounded-2xl flex items-center justify-between gap-4 hover:border-blue-200 transition-colors">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900 text-sm">Analytics</h3>
                    <p className="text-xs text-slate-500">Helps us understand how you use the platform.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      aria-label="Toggle Analytics cookies"
                      checked={preferences.analytics}
                      onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-blue-300/50 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                  </label>
                </div>

                <div className="p-4 border border-slate-100 rounded-2xl flex items-center justify-between gap-4 hover:border-blue-200 transition-colors">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900 text-sm">Marketing</h3>
                    <p className="text-xs text-slate-500">Enables personalized content and social features.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      aria-label="Toggle Marketing cookies"
                      checked={preferences.marketing}
                      onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-blue-300/50 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                  </label>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={acceptAll}
                  className={PILL_SECONDARY}
                >
                  Accept all
                </button>
                <button
                  type="button"
                  onClick={savePreferences}
                  className={PILL_PRIMARY}
                >
                  Save choice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent;
