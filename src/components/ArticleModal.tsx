import React from 'react';
import { X, Calendar, Clock, Share2, Bookmark } from 'lucide-react';
import { NewsItem } from '../types';
import { WireframePlaceholder } from './WireframePlaceholder';

interface ArticleModalProps {
  article: NewsItem | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="bg-white border-2 border-zinc-800 rounded max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden font-sans max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-300 pb-3 mb-4 sticky top-0 bg-white z-10">
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
            BẢN TIN MARATHON // WIREFRAME ARTICLE
          </div>
          <button
            onClick={onClose}
            className="p-1 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Article Meta */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.date}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 leading-snug uppercase font-mono">
            {article.title}
          </h2>

          <div className="aspect-16/9 w-full rounded border border-zinc-300 overflow-hidden my-4">
            <WireframePlaceholder
              className="w-full h-full"
              showDiagonal={true}
              label="HÌNH ẢNH MINH HỌA BÀI BÁO"
              sublabel="PRESS PHOTO WIREFRAME"
            />
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans">
            <p className="font-semibold text-zinc-900 italic">
              {article.summary}
            </p>
            <p>
              Đối với môn chạy bộ đường dài, việc xây dựng kỷ luật tập luyện và phân bổ sức hợp lý quan trọng hơn tốc độ ban đầu. Các chuyên gia điền kinh khuyến cáo runner nên lập kế hoạch tập luyện tuần tự (running plan), kết hợp các buổi chạy chậm tích lũy (long slow distance) và các bài tập bổ trợ cơ lõi.
            </p>
            <p>
              Tại giải VnExpress Marathon Nha Trang 2026, ban tổ chức tiếp tục bố trí đội ngũ pacer (người dẫn tốc) chuyên nghiệp ở tất cả các mốc thời gian từ 3h30 đến 6h30 nhằm hỗ trợ tối đa cho các vận động viên đạt được mục tiêu cá nhân.
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">
            <span className="text-zinc-500 font-mono text-[11px]">Nguồn: Ban Chuyên Môn VnExpress Marathon</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Đã lưu bài viết!')}
                className="p-2 border border-zinc-300 hover:border-zinc-800 rounded text-zinc-700 hover:text-black transition-colors"
                title="Lưu bài viết"
              >
                <Bookmark className="w-4 h-4" />
              </button>
              <button
                onClick={() => alert('Đã sao chép liên kết bài viết!')}
                className="p-2 border border-zinc-300 hover:border-zinc-800 rounded text-zinc-700 hover:text-black transition-colors"
                title="Chia sẻ"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
