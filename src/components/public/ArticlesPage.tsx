import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  User,
  Tag,
  Search,
  Sparkles
} from 'lucide-react';

export const ArticlesPage: React.FC = () => {
  const { articles, navigateToArticleDetail } = usePharmacy();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Semua', 'Panduan Obat', 'Info Penyakit', 'Tips Kesehatan'];

  const publishedArticles = articles.filter((a) => a.isPublished);

  const filteredArticles = publishedArticles.filter((art) => {
    if (selectedCategory !== 'Semua' && art.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const featuredArticle = publishedArticles[0];
  const listArticles = filteredArticles.filter((a) => a.id !== (selectedCategory === 'Semua' && !searchQuery ? featuredArticle?.id : ''));

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-2xl sm:rounded-3xl p-5 sm:p-12 text-white shadow-lg space-y-2 sm:space-y-4">
        <div className="max-w-2xl space-y-1 sm:space-y-2">
          <span className="text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider block">
            Pusat Edukasi Kefarmasian
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Artikel & Tips Kesehatan
          </h1>
          <p className="text-emerald-100 text-xs sm:text-base leading-relaxed">
            Informasi terpercaya yang disusun langsung oleh Apoteker kami untuk membantu Anda dan keluarga memahami aturan obat dan menjaga kesehatan secara bijak.
          </p>
        </div>
      </div>

      {/* Filter Categories and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 min-h-[38px] ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Cari artikel kesehatan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white min-h-[42px]"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Featured Article (Top Card) */}
      {selectedCategory === 'Semua' && !searchQuery && featuredArticle && (
        <div
          onClick={() => navigateToArticleDetail(featuredArticle.id)}
          className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all cursor-pointer group grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 relative h-48 sm:h-80 lg:h-full overflow-hidden bg-slate-100">
            <img
              src={featuredArticle.coverImage}
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-emerald-600 text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-2xs">
              Artikel Pilihan
            </div>
          </div>

          <div className="lg:col-span-6 p-4 sm:p-10 flex flex-col justify-between space-y-3 sm:space-y-4">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-slate-500 font-medium flex-wrap">
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {featuredArticle.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  {featuredArticle.publishedAt}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  {featuredArticle.readTimeMinutes} mnt baca
                </span>
              </div>

              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight">
                {featuredArticle.title}
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-none">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  AP
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">{featuredArticle.author}</p>
                  <p className="text-[10px] text-slate-400">{featuredArticle.authorRole}</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
                <span>Baca</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Articles (3 Columns on Desktop, 1 on Mobile) */}
      <div className="space-y-4 sm:space-y-6">
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
          {selectedCategory === 'Semua' ? 'Artikel Lainnya' : `Kategori: ${selectedCategory}`}
        </h3>

        {listArticles.length === 0 ? (
          <div className="p-8 sm:p-12 text-center bg-white rounded-2xl sm:rounded-3xl border border-slate-200">
            <p className="text-slate-500 text-xs sm:text-sm">Tidak ada artikel dalam pencarian ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {listArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => navigateToArticleDetail(art.id)}
                className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-40 sm:h-48 overflow-hidden bg-slate-100">
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-emerald-600 text-white text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full">
                      {art.category}
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 space-y-1.5 sm:space-y-2">
                    <div className="flex items-center gap-2 text-[10px] sm:text-[11px] text-slate-400 font-medium">
                      <span>{art.publishedAt}</span>
                      <span>•</span>
                      <span>{art.readTimeMinutes} menit baca</span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors leading-snug">
                      {art.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-6 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium text-[11px] sm:text-xs">{art.author}</span>
                  <span className="font-bold text-emerald-700 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Baca</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
