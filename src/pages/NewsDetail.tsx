import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Calendar, MapPin, MessageCircle,
  Linkedin, Copy, Check, Facebook, Newspaper,
} from "lucide-react";
import { useState, useEffect } from "react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  updatedAt: string;
  language: string;
  state: string;
  slug: string;
}

const XLogo = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
  </svg>
);

function formatDate(dateString?: string) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('en-GB', { month: 'long' });
  const year = date.getFullYear();
  return `${day} ${month}, ${year}`;
}

function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-2 border-slate-200" />
        <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-blue-600 border-r-red-500 animate-spin" />
      </div>
      <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">Loading article</p>
    </div>
  );
}

function ShareButtons({
  copied,
  onShare,
}: {
  copied: boolean;
  onShare: (platform: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 bg-white p-2 rounded-full border border-slate-100 shadow-sm">
      <button type="button" aria-label="Share on Facebook" onClick={() => onShare('facebook')} className="w-9 h-9 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-full transition-colors"><Facebook size={18} /></button>
      <button type="button" aria-label="Share on WhatsApp" onClick={() => onShare('whatsapp')} className="w-9 h-9 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-full transition-colors"><MessageCircle size={18} /></button>
      <button type="button" aria-label="Share on X" onClick={() => onShare('x')} className="w-9 h-9 flex items-center justify-center text-slate-900 hover:bg-slate-100 rounded-full transition-colors"><XLogo /></button>
      <button type="button" aria-label="Share on LinkedIn" onClick={() => onShare('linkedin')} className="w-9 h-9 flex items-center justify-center text-blue-700 hover:bg-blue-50 rounded-full transition-colors"><Linkedin size={18} /></button>
      <button type="button" aria-label="Copy link" onClick={() => onShare('copy')} className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
        {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
      </button>
    </div>
  );
}

function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [coverError, setCoverError] = useState(false);
  const CLIENT_KEY = import.meta.env.VITE_CLIENT_KEY;

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`${CLIENT_KEY}/api/news`)
      .then(res => res.json())
      .then(data => {
        const rawData: BlogPost[] = Array.isArray(data) ? data : (data.data || []);
        const found = rawData.find((b: BlogPost) => b.slug === slug);
        setPost(found || null);
      })
      .catch(err => console.error("Detail Fetch Error:", err))
      .finally(() => setLoading(false));
  }, [slug, CLIENT_KEY]);

  const handleShare = (platform: string) => {
    if (!post) return;
    const url = window.location.href;
    const text = `Read this: ${post.title}`;

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return;
    }

    const links: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      x: `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    };
    window.open(links[platform], '_blank');
  };

  if (loading) return <LoadingSpinner />;

  if (!post) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-6 px-6">
      <Newspaper size={48} className="text-slate-300" />
      <h2 className="text-2xl font-serif font-bold text-slate-900">Article not found</h2>
      <p className="text-slate-500 text-center max-w-md">This article may have been removed or the link is incorrect.</p>
      <button
        type="button"
        onClick={() => navigate('/news&blog')}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-linear-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 shadow-md transition-all"
      >
        <ArrowLeft size={16} />
        Back to news
      </button>
    </div>
  );

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Sticky header */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/news&blog')}
            className="inline-flex items-center gap-3 text-slate-500 hover:text-blue-700 transition-all group shrink-0"
          >
            <span className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center group-hover:bg-slate-50">
              <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            </span>
            <span className="text-sm font-semibold hidden sm:inline">Back to news</span>
          </button>
          <ShareButtons copied={copied} onShare={handleShare} />
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-6 py-10 md:py-14">
        <div className="space-y-6 mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-blue-100">
            {post.category}
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight text-left">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-6 text-slate-400 text-xs font-semibold uppercase tracking-wide">
              <span className="flex items-center gap-2"><Calendar size={14} className="text-blue-600"/> {formatDate(post.updatedAt)}</span>
              <span className="flex items-center gap-2"><MapPin size={14} className="text-red-500"/> {post.state}</span>
            </div>
          </div>
        </div>

        <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-xl border border-slate-100 mb-10 md:mb-12 bg-linear-to-br from-blue-700 via-blue-800 to-red-600">
          {post.coverImage && !coverError ? (
            <img
              src={post.coverImage}
              loading="eager"
              fetchPriority="high"
              onError={() => setCoverError(true)}
              className="w-full h-full object-cover"
              alt={post.title}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Newspaper size={56} className="text-white/40" />
            </div>
          )}
        </div>

        <div className="prose prose-lg prose-slate max-w-none prose-p:leading-relaxed prose-p:text-slate-600">
          <div className="text-lg">
            {post.content
              .split(/\n\s*\n/)
              .filter((p: string) => p.trim() !== '')
              .map((para: string, i: number) => (
                <p
                  key={i}
                  className="mb-8 last:mb-0"
                  style={{
                    textAlign: 'justify',
                    hyphens: 'auto',
                    wordBreak: 'break-word',
                    WebkitHyphens: 'auto',
                    MozHyphens: 'auto',
                  }}
                >
                  {para.trim()}
                </p>
              ))
            }
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">Enjoyed this article? Share it with your network.</p>
          <ShareButtons copied={copied} onShare={handleShare} />
        </div>
      </article>
    </main>
  );
}

export default NewsDetail;
