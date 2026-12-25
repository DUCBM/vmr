import React, { useState, useEffect } from 'react';
import { Newspaper, ChevronRight, Calendar, Clock, Loader2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { NewsItem } from '../types';
import { WireframePlaceholder } from './WireframePlaceholder';

interface NewsSectionProps {
  onSelectArticle: (news: any) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onSelectArticle }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    api.news.getAll()
      .then((res) => {
        if (isMounted) {
          if (res.success) {
            setNews(res.data);
          } else {
            setError('Không thể tải tin tức');
          }
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Lỗi kết nối khi tải tin tức');
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="news" className="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
              TIN TỨC
            </h2>
            <p className="text-xs text-zinc-600 mt-0.5">
              Cập nhật tin tức giải chạy, cẩm nang tập luyện & câu chuyện runner
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-500">
            VNEXPRESS RUNNING
          </div>
        </div>

        {/* LOADING SKELETON */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border border-zinc-200 rounded overflow-hidden">
                <div className="aspect-16/10 bg-zinc-200"></div>
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-zinc-200 rounded w-1/3"></div>
                  <div className="h-4 bg-zinc-300 rounded w-4/5"></div>
                  <div className="h-3 bg-zinc-200 rounded w-full"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!isLoading && error && (
          <div className="p-6 text-center border border-zinc-200 bg-zinc-50 rounded text-xs text-zinc-500">
            {error}
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !error && news.length === 0 && (
          <div className="p-8 text-center border border-zinc-200 bg-zinc-50 rounded text-xs text-zinc-500">
            Chưa có tin tức mới nào được đăng tải.
          </div>
        )}

        {/* 3-Column News Grid */}
        {!isLoading && !error && news.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((article, index) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="border border-zinc-300 hover:border-zinc-800 bg-white rounded overflow-hidden flex flex-col transition-all cursor-pointer group"
              >
                {/* Wireframe Thumbnail */}
                <div className="relative aspect-16/10 bg-zinc-100 border-b border-zinc-300 overflow-hidden">
                  <WireframePlaceholder
                    className="w-full h-full"
                    showDiagonal={true}
                    icon={<Newspaper className="w-6 h-6 text-zinc-400 group-hover:text-zinc-700 transition-colors" />}
                    label={`ARTICLE #${index + 1}`}
                    sublabel="VM NEWS WIRE"
                  />
                </div>

                {/* News Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 mb-1.5">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-sm font-bold text-zinc-900 leading-snug group-hover:text-zinc-600 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:translate-x-0.5 transition-transform">
                    <span>Đọc tiếp</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
