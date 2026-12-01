import { Newspaper, ArrowRight, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface NewsItem {
  id?: string | number;
  slug: string;
  title: string;
  excerpt?: string;
  imageUrl?: string;
  coverImage?: string;
  publishedAt?: string;
  updatedAt?: string;
}

function formatArticleDate(dateString?: string) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function ArticleCover({ src, title }: { src?: string; title: string }) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <div className="w-full h-48 md:h-52 flex items-center justify-center bg-linear-to-br from-blue-700 via-blue-800 to-red-600">
        <Newspaper size={40} className="text-white/50" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-48 md:h-52 overflow-hidden">
      <img
        src={src}
        alt={title}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

export default function NewsHero() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY || "";

  useEffect(() => {
    const baseUrl = CLIENT_KEY.replace(/\/$/, "");
    const finalUrl = `${baseUrl}/api/news?limit=3`;

    const fetchNews = async () => {
      try {
        const res = await fetch(finalUrl);
        const data = await res.json();
        const finalData = Array.isArray(data) ? data : data?.data || [];
        setNews(finalData);
      } catch (err) {
        console.error("News Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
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
            Loading articles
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
            <Newspaper size={14} />
            Stay informed
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
            News & <span className="text-red-600">Blogs</span>
          </h2>
          <p className="mt-5 text-gray-600 text-lg leading-relaxed">
            Stay updated with the latest news, success stories, educational insights, cultural
            events, and articles related to French language and Francophone initiatives in
            Nigeria.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="w-10 h-1 rounded-full bg-blue-700" />
            <span className="w-10 h-1 rounded-full bg-gray-200" />
            <span className="w-10 h-1 rounded-full bg-red-600" />
          </div>
          
          <div className="mb-10 mt-14 md:mb-14">
          <h3 className="text-1xl md:text-2xl font-serif font-bold text-slate-900 mb-4">
            Events From Social Media
          </h3>
        </div>
          <script src="https://elfsightcdn.com/platform.js" async></script>
          <div className="elfsight-app-6135402b-2d91-439b-a10d-3c88247b3daa" data-elfsight-app-lazy></div>
        </div>

        <div className="mb-10 md:mb-14 flex justify-center">
          <h3 className="text-1xl md:text-2xl font-serif font-bold text-slate-900 mb-4">
            Other Articles & Blogs
          </h3>
        </div>
        {news.length === 0 ? (
          <div className="text-center pb-12 text-slate-400 italic">
            No articles found. Check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10">
            {news.map((item) => {
              const formattedDate = formatArticleDate(item.updatedAt || item.publishedAt);
              const cover = item.imageUrl || item.coverImage;

              return (
                <button
                  key={item?.id || item?.slug}
                  type="button"
                  onClick={() => navigate(`/news/${item.slug}`)}
                  className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative">
                    <ArticleCover src={cover} title={item.title} />
                    <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-blue-700 backdrop-blur-sm border border-white/50">
                      <Newspaper size={12} />
                      Article
                    </span>
                  </div>

                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    {formattedDate && (
                      <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                        <Calendar size={13} className="shrink-0" />
                        <span>{formattedDate}</span>
                      </div>
                    )}

                    <h3 className="font-serif font-bold text-xl text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>

                    {item.excerpt && (
                      <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">
                        {item.excerpt}
                      </p>
                    )}

                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      Read full story
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate("/news&blog")}
            className="group inline-flex items-center gap-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-blue-900/20 transition-all active:scale-95"
          >
            Explore all articles
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
