import React from 'react';
import { X, Award, Download, Share2, CheckCircle2, Clock, Zap, MapPin } from 'lucide-react';
import { RunnerRank } from '../types';

interface ResultModalProps {
  runner: RunnerRank | null;
  onClose: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({ runner, onClose }) => {
  if (!runner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="bg-white border-2 border-zinc-800 rounded max-w-xl w-full p-6 shadow-2xl relative overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-300 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-zinc-900" />
            <span className="font-mono text-xs uppercase tracking-wider font-bold text-zinc-900">
              KẾT QUẢ THI ĐẤU & CHỨNG NHẬN ĐIỆN TỬ
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Wireframe Box */}
        <div className="border-2 border-dashed border-zinc-500 bg-zinc-50 p-6 rounded text-center relative overflow-hidden">
          {/* Subtle background seal */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <Award className="w-64 h-64 text-black" />
          </div>

          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
            VNEXPRESS MARATHON NHA TRANG 2026
          </div>
          <div className="text-sm font-black uppercase tracking-tight text-zinc-900 mt-0.5 font-mono">
            CERTIFICATE OF COMPLETION
          </div>
          <div className="text-[11px] text-zinc-600 italic">Chứng nhận hoàn thành cự ly {runner.distance}</div>

          {/* Runner Name */}
          <div className="my-4 py-2 border-y border-zinc-300">
            <div className="text-xl font-black text-zinc-950 uppercase tracking-tight font-serif">
              {runner.name}
            </div>
            <div className="font-mono text-xs text-zinc-600 mt-0.5">
              BIB: <span className="font-bold text-black">{runner.bib}</span> | Giới tính: {runner.gender === 'M' ? 'Nam' : 'Nữ'}
            </div>
          </div>

          {/* Timing Stats Grid */}
          <div className="grid grid-cols-3 gap-2 text-center my-4 font-mono text-xs">
            <div className="p-2 border border-zinc-300 bg-white rounded">
              <div className="text-[10px] text-zinc-500 uppercase">CHIP TIME</div>
              <div className="text-sm font-bold text-zinc-900 mt-0.5">{runner.finishTime}</div>
            </div>
            <div className="p-2 border border-zinc-300 bg-white rounded">
              <div className="text-[10px] text-zinc-500 uppercase">AVG PACE</div>
              <div className="text-sm font-bold text-zinc-900 mt-0.5">{runner.pace}/km</div>
            </div>
            <div className="p-2 border border-zinc-300 bg-white rounded">
              <div className="text-[10px] text-zinc-500 uppercase">HẠNG (RANK)</div>
              <div className="text-sm font-bold text-zinc-900 mt-0.5">#{runner.rank}</div>
            </div>
          </div>

          {/* Split checkpoints mock */}
          <div className="border-t border-zinc-300 pt-3 text-[11px] font-mono text-zinc-600 flex items-center justify-around">
            <span>KM 10: 00:58:12</span>
            <span>•</span>
            <span>KM 21: 02:04:45</span>
            <span>•</span>
            <span>KM 30: 03:01:22</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between text-xs">
          <div className="text-[11px] text-zinc-500 font-mono">
            Xác thực bởi VnExpress Marathon Chiptime
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert('Đã sao chép liên kết chứng nhận!')}
              className="px-3 py-1.5 border border-zinc-300 hover:border-zinc-800 rounded flex items-center gap-1 text-zinc-700 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Chia sẻ</span>
            </button>
            <button
              onClick={() => alert('Đang tạo file tải xuống bản in chứng nhận (PDF)...')}
              className="px-4 py-1.5 bg-zinc-900 hover:bg-black text-white rounded font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải chứng nhận PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
