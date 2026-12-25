import React, { useState } from 'react';
import { X, Download, Share2, Tag, Camera, Folder, FolderOpen, Search, Check, FileArchive } from 'lucide-react';
import { WireframePlaceholder } from './WireframePlaceholder';

interface PhotoDetailModalProps {
  photo: any | null;
  onClose: () => void;
}

export const PhotoDetailModal: React.FC<PhotoDetailModalProps> = ({ photo, onClose }) => {
  const [bibFilter, setBibFilter] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!photo) return null;

  const totalCount = photo.photoCount || 1200;
  // Generate sample sub-items inside this folder
  const samplePhotos = Array.from({ length: 8 }, (_, i) => ({
    id: `${photo.id}-sub-${i + 1}`,
    frame: `#${String(i + 1).padStart(3, '0')}`,
    time: `06:${10 + i * 4}:${(20 + i * 5) % 60}`,
    bib: ['98888', '12314', '90166', '81986', '42005', '50800', '61041', '72109'][i],
  }));

  const filteredSamples = bibFilter.trim()
    ? samplePhotos.filter((s) => s.bib.includes(bibFilter.trim()))
    : samplePhotos;

  const handleDownloadAll = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs">
      <div className="bg-white border-2 border-zinc-800 rounded max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-300 px-6 py-3.5 bg-zinc-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-zinc-900 text-white rounded flex items-center justify-center">
              <FolderOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold bg-zinc-200 text-zinc-800 px-1.5 py-0.5 rounded">
                  {photo.folderCode || 'ALBUM-FOLDER'}
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  {photo.category} • {photo.distance}
                </span>
              </div>
              <h3 className="font-bold text-zinc-900 text-sm sm:text-base leading-tight">
                {photo.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar inside folder */}
        <div className="px-6 py-3 border-b border-zinc-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-zinc-900 text-sm">
              {totalCount.toLocaleString('vi-VN')} ảnh
            </span>
            <span className="text-zinc-400">•</span>
            <span className="text-zinc-600 font-mono text-[11px] truncate">
              Vị trí: {photo.location}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick search BIB inside folder */}
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 absolute left-2.5 text-zinc-400" />
              <input
                type="text"
                value={bibFilter}
                onChange={(e) => setBibFilter(e.target.value)}
                placeholder="Lọc số BIB trong folder..."
                className="pl-8 pr-2.5 py-1 text-xs font-mono border border-zinc-300 rounded focus:border-zinc-800 outline-none w-48 bg-zinc-50"
              />
            </div>

            <button
              onClick={handleDownloadAll}
              className="px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded font-mono font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileArchive className="w-3.5 h-3.5" />
              <span>Tải ZIP Folder</span>
            </button>
          </div>
        </div>

        {/* Download Success Notice */}
        {downloadSuccess && (
          <div className="bg-zinc-900 text-white px-4 py-2 text-xs font-mono flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-white" />
              <span>Đang đóng gói và chuẩn bị liên kết tải xuống {totalCount.toLocaleString('vi-VN')} ảnh gốc (định dạng ZIP)...</span>
            </div>
            <span className="text-zinc-400 text-[10px]">Ước tính ~4.2 GB</span>
          </div>
        )}

        {/* Folder Content: Sample Photos Grid */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
            <span>Hiển thị mẫu ảnh trong folder (8 ảnh đại diện):</span>
            <span>Chất lượng ảnh: 4000x2666px (High-Res)</span>
          </div>

          {filteredSamples.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-zinc-300 rounded bg-zinc-50 text-xs font-mono text-zinc-500">
              Không tìm thấy ảnh chứa số BIB #{bibFilter} trong folder này.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {filteredSamples.map((sample) => (
                <div
                  key={sample.id}
                  className="border border-zinc-300 rounded overflow-hidden bg-zinc-50 group hover:border-zinc-800 transition-colors"
                >
                  <div className="aspect-4/3 relative bg-zinc-100 border-b border-zinc-200">
                    <WireframePlaceholder
                      className="w-full h-full"
                      showDiagonal={true}
                      icon={<Camera className="w-5 h-5 text-zinc-400" />}
                      label={sample.frame}
                      sublabel={sample.time}
                    />
                    <div className="absolute bottom-1 right-1 bg-zinc-900 text-white text-[9px] font-mono px-1 py-0.2 rounded">
                      BIB #{sample.bib}
                    </div>
                  </div>
                  <div className="p-2 bg-white flex items-center justify-between text-[10px] font-mono">
                    <span className="text-zinc-600">{sample.time}</span>
                    <button
                      onClick={() => alert(`Đang tải ảnh độ phân giải cao cho BIB #${sample.bib}...`)}
                      className="text-zinc-900 font-bold hover:underline cursor-pointer flex items-center gap-0.5"
                    >
                      <Download className="w-2.5 h-2.5" />
                      <span>Tải ảnh</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between text-xs">
          <div className="text-[11px] font-mono text-zinc-500">
            Dữ liệu ảnh lưu trữ máy chủ: <strong>Lưu giữ trong vòng 90 ngày</strong> sau ngày thi đấu chính thức.
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 border border-zinc-400 hover:border-zinc-900 rounded font-mono font-bold text-zinc-800 transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
