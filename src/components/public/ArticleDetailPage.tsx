import React from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Bookmark,
  ChevronRight,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';

export const ArticleDetailPage: React.FC = () => {
  const {
    articles,
    selectedArticleId,
    setPublicPage,
    navigateToArticleDetail,
    getWhatsAppUrl,
    showToast
  } = usePharmacy();

  const article = articles.find((a) => a.id === selectedArticleId) || articles[0];

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">Artikel tidak ditemukan.</p>
        <button
          onClick={() => setPublicPage('artikel')}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
        >
          Kembali ke Daftar Artikel
        </button>
      </div>
    );
  }

  const relatedArticles = articles
    .filter((a) => a.id !== article.id && a.isPublished)
    .slice(0, 3);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Tautan artikel berhasil disalin!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <button
          onClick={() => setPublicPage('beranda')}
          className="hover:text-emerald-700 cursor-pointer"
        >
          Beranda
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button
          onClick={() => setPublicPage('artikel')}
          className="hover:text-emerald-700 cursor-pointer"
        >
          Artikel Kesehatan
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800 font-bold truncate max-w-xs">{article.title}</span>
      </div>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            {article.category}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-slate-200 pb-6 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
              AR
            </div>
            <div>
              <p className="font-bold text-slate-900">{article.author}</p>
              <p className="text-[11px] text-emerald-700 font-medium">{article.authorRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              {article.publishedAt}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              {article.readTimeMinutes} menit baca
            </span>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors ml-2 cursor-pointer"
              title="Bagikan Artikel"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Featured Cover Image */}
      <div className="rounded-3xl overflow-hidden shadow-md bg-slate-100 max-h-[420px]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Excerpt Lead Box */}
      <div className="p-6 rounded-2xl bg-emerald-50/70 border-l-4 border-emerald-600 text-emerald-950 text-base font-medium leading-relaxed">
        {article.excerpt}
      </div>

      {/* Article Content Body (Formatted Markdown/Sections) */}
      <article className="prose prose-slate max-w-none text-base text-slate-700 leading-relaxed space-y-6">
        {article.content.split('\n\n').map((paragraph, idx) => {
          const trimmed = paragraph.trim();
          if (!trimmed) return null;

          if (trimmed.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-xl font-bold text-slate-900 mt-8 mb-3">
                {trimmed.replace('### ', '')}
              </h3>
            );
          }

          if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
            return (
              <h4 key={idx} className="text-base font-bold text-emerald-800 mt-4">
                {trimmed.replace(/\*\*/g, '')}
              </h4>
            );
          }

          if (trimmed.startsWith('- ')) {
            const items = trimmed.split('\n- ');
            return (
              <ul key={idx} className="list-disc pl-5 space-y-2 my-4">
                {items.map((item, i) => (
                  <li key={i} className="text-slate-700 text-sm sm:text-base">
                    {item.replace(/^- /, '')}
                  </li>
                ))}
              </ul>
            );
          }

          return (
            <p key={idx} className="text-slate-700 text-base leading-relaxed">
              {trimmed}
            </p>
          );
        })}
      </article>

      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="flex items-center gap-2 pt-6 border-t border-slate-200 flex-wrap">
          <span className="text-xs font-bold text-slate-500">Topik:</span>
          {article.tags.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* Pharmacist Consultation Note */}
      <div className="p-6 rounded-2xl bg-white border border-emerald-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Konsultasi Terkait Topik Ini?</h4>
            <p className="text-xs text-slate-500">
              Tim Apoteker kami siap menjawab pertanyaan kesehatan Anda secara gratis via WhatsApp.
            </p>
          </div>
        </div>

        <a
          href={getWhatsAppUrl(`Halo Apoteker, saya membaca artikel "${article.title}" dan ingin bertanya lebih lanjut.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shrink-0 flex items-center gap-2 transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Tanya Apoteker</span>
        </a>
      </div>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <div className="pt-10 space-y-6">
          <h3 className="text-2xl font-extrabold text-slate-900">
            Artikel Terkait Lainnya
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <div
                key={rel.id}
                onClick={() => navigateToArticleDetail(rel.id)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 overflow-hidden bg-slate-100">
                    <img
                      src={rel.coverImage}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] font-bold text-emerald-700">
                      {rel.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-2 group-hover:text-emerald-700 transition-colors">
                      {rel.title}
                    </h4>
                  </div>
                </div>

                <div className="p-4 pt-0 text-[11px] text-slate-400">
                  {rel.readTimeMinutes} menit baca
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="pt-6 text-center">
        <button
          onClick={() => setPublicPage('artikel')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Semua Artikel</span>
        </button>
      </div>
    </div>
  );
};
