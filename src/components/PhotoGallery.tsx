import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Camera, Upload, User, Sparkles, CheckCircle2, Download, 
  Share2, X, Folder, FolderOpen, ArrowRight, Clock, MapPin, 
  RotateCcw, FileArchive, Maximize2, Check, Zap, Eye, Loader2
} from 'lucide-react';
import { api } from '../services/api';
import { WireframePlaceholder } from './WireframePlaceholder';

interface PhotoGalleryProps {
  onSelectPhoto: (photo: any) => void;
}

interface PersonalPhoto {
  id: string;
  time: string;
  checkpoint: string;
  tag: string;
  fileSize: string;
  matchScore?: number;
  exifInfo?: string;
}

// Kho ảnh wireframe mô phỏng các góc máy trên đường đua
const SAMPLE_MALE_PHOTOS: PersonalPhoto[] = [
  {
    id: 'ph-m-1',
    time: '03:00:15',
    checkpoint: 'Vạch xuất phát • Quảng trường 2/4',
    tag: 'START LINE',
    fileSize: '5.2 MB',
    matchScore: 99,
    exifInfo: '70mm • f/2.8 • 1/2000s • ISO 400',
  },
  {
    id: 'ph-m-2',
    time: '04:12:40',
    checkpoint: 'Chân đèo Lương Sơn • Đón bình minh',
    tag: 'LUONG SON PASS',
    fileSize: '6.1 MB',
    matchScore: 98,
    exifInfo: '135mm • f/2.8 • 1/1600s • ISO 200',
  },
  {
    id: 'ph-m-3',
    time: '05:15:22',
    checkpoint: 'Đỉnh đèo Lương Sơn • Nhìn ra vịnh',
    tag: 'SUMMIT VIEW',
    fileSize: '4.8 MB',
    matchScore: 97,
    exifInfo: '200mm • f/3.2 • 1/2000s • ISO 160',
  },
  {
    id: 'ph-m-4',
    time: '05:48:10',
    checkpoint: 'Đường ven biển Phạm Văn Đồng',
    tag: 'COASTAL ROAD',
    fileSize: '5.5 MB',
    matchScore: 99,
    exifInfo: '85mm • f/2.0 • 1/2500s • ISO 100',
  },
  {
    id: 'ph-m-5',
    time: '06:12:35',
    checkpoint: 'Cầu Trần Phú lộng gió',
    tag: 'TRAN PHU BRIDGE',
    fileSize: '4.9 MB',
    matchScore: 96,
    exifInfo: '70mm • f/2.8 • 1/2000s • ISO 100',
  },
  {
    id: 'ph-m-6',
    time: '06:28:50',
    checkpoint: 'Thảm đỏ cán đích Finisher',
    tag: 'FINISH LINE',
    fileSize: '7.3 MB',
    matchScore: 99,
    exifInfo: '50mm • f/1.8 • 1/3200s • ISO 100',
  },
  {
    id: 'ph-m-7',
    time: '06:35:10',
    checkpoint: 'Khu vực trao kỷ niệm chương & Khắc tên',
    tag: 'MEDAL CEREMONY',
    fileSize: '5.7 MB',
    matchScore: 98,
    exifInfo: '35mm • f/2.2 • 1/1000s • ISO 200',
  },
  {
    id: 'ph-m-8',
    time: '06:45:00',
    checkpoint: 'Chụp lưu niệm cùng đồng đội CLB',
    tag: 'CLUB TEAM',
    fileSize: '6.4 MB',
    matchScore: 95,
    exifInfo: '24mm • f/4.0 • 1/800s • ISO 200',
  },
];

const SAMPLE_FEMALE_PHOTOS: PersonalPhoto[] = [
  {
    id: 'ph-f-1',
    time: '04:00:10',
    checkpoint: 'Vạch xuất phát 21KM • Trần Phú',
    tag: 'START LINE',
    fileSize: '5.1 MB',
    matchScore: 99,
    exifInfo: '70mm • f/2.8 • 1/2000s • ISO 400',
  },
  {
    id: 'ph-f-2',
    time: '04:45:20',
    checkpoint: 'Cầu Trần Phú bình minh',
    tag: 'TRAN PHU BRIDGE',
    fileSize: '4.7 MB',
    matchScore: 98,
    exifInfo: '135mm • f/2.8 • 1/1600s • ISO 200',
  },
  {
    id: 'ph-f-3',
    time: '05:30:15',
    checkpoint: 'Khúc cua biển Vịnh Nha Trang',
    tag: 'BAY COAST',
    fileSize: '5.8 MB',
    matchScore: 97,
    exifInfo: '85mm • f/2.2 • 1/2000s • ISO 100',
  },
  {
    id: 'ph-f-4',
    time: '06:10:05',
    checkpoint: 'Cán đích rạng rỡ cự ly 21KM',
    tag: 'FINISH LINE',
    fileSize: '6.9 MB',
    matchScore: 99,
    exifInfo: '50mm • f/1.8 • 1/3200s • ISO 100',
  },
  {
    id: 'ph-f-5',
    time: '06:18:40',
    checkpoint: 'Nụ cười rạng rỡ cùng huy chương',
    tag: 'FINISHER MEDAL',
    fileSize: '5.3 MB',
    matchScore: 98,
    exifInfo: '35mm • f/2.0 • 1/1200s • ISO 160',
  },
  {
    id: 'ph-f-6',
    time: '06:30:00',
    checkpoint: 'Check-in tại photobooth giải chạy',
    tag: 'PHOTOBOOTH',
    fileSize: '5.9 MB',
    matchScore: 96,
    exifInfo: '28mm • f/3.5 • 1/1000s • ISO 200',
  },
];

interface PersonalSearchResult {
  runnerName: string;
  bib: string;
  distance: string;
  finishTime: string;
  pace: string;
  searchMethod: 'bib' | 'face';
  photos: PersonalPhoto[];
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ onSelectPhoto }) => {
  const [searchType, setSearchType] = useState<'bib' | 'face'>('bib');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [personalResult, setPersonalResult] = useState<PersonalSearchResult | null>(null);
  const [selectedPersonalPhoto, setSelectedPersonalPhoto] = useState<PersonalPhoto | null>(null);
  const [downloadAllSuccess, setDownloadAllSuccess] = useState(false);
  const [showAllAlbums, setShowAllAlbums] = useState(false);
  const [albums, setAlbums] = useState<any[]>([]);
  const [isLoadingAlbums, setIsLoadingAlbums] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Tải danh sách album tham khảo từ API Service
  useEffect(() => {
    let isMounted = true;
    api.photos.getAll().then((res) => {
      if (isMounted && res.success) {
        setAlbums(res.data);
        setIsLoadingAlbums(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Xử lý tìm kiếm bằng Số BIB hoặc Họ Tên qua API Service
  const handleSearchByBib = async (queryToSearch?: string) => {
    const term = (queryToSearch !== undefined ? queryToSearch : searchQuery).trim();
    if (!term) return;

    const lowerTerm = term.toLowerCase();
    let matchedRunner: any = null;

    try {
      const runnerRes = await api.runners.search(term);
      if (runnerRes.success && runnerRes.data) {
        matchedRunner = runnerRes.data;
      }
    } catch {}

    const isFemale = matchedRunner?.gender === 'F' || lowerTerm.includes('hà') || lowerTerm.includes('nữ') || lowerTerm.includes('mai');

    const result: PersonalSearchResult = {
      runnerName: matchedRunner ? matchedRunner.name : (term.match(/^\d+$/) ? `Vận động viên BIB ${term}` : term),
      bib: matchedRunner ? matchedRunner.bib : (term.match(/^\d+$/) ? term : '42001'),
      distance: matchedRunner ? `${matchedRunner.distance} Marathon` : '42KM Full Marathon',
      finishTime: matchedRunner ? matchedRunner.finishTime : '03:45:20',
      pace: matchedRunner ? matchedRunner.pace : '05:20 /km',
      searchMethod: 'bib',
      photos: isFemale ? SAMPLE_FEMALE_PHOTOS : SAMPLE_MALE_PHOTOS,
    };

    setPersonalResult(result);
  };

  // Kích hoạt mô phỏng quét AI theo khuôn mặt
  const triggerFaceScan = (gender: 'male' | 'female' = 'male') => {
    setIsScanning(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setPersonalResult({
            runnerName: gender === 'female' ? 'Phạm Thu Hà' : 'Bùi Minh Đức',
            bib: gender === 'female' ? '42101' : '42001',
            distance: gender === 'female' ? '21KM Half Marathon' : '42KM Full Marathon',
            finishTime: gender === 'female' ? '01:52:10' : '03:00:00',
            pace: gender === 'female' ? '05:18 /km' : '04:16 /km',
            searchMethod: 'face',
            photos: gender === 'female' ? SAMPLE_FEMALE_PHOTOS : SAMPLE_MALE_PHOTOS,
          });
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      triggerFaceScan('male');
    }
  };

  const handleDownloadAllZip = () => {
    setDownloadAllSuccess(true);
    setTimeout(() => setDownloadAllSuccess(false), 3500);
  };

  // Số lượng album hiển thị tham khảo
  const displayedAlbums = showAllAlbums ? albums : albums.slice(0, 8);

  return (
    <section id="photos" className="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-7">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-zinc-900" />
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
                TÌM KIẾM ẢNH ĐƯỜNG ĐUA // AI & SỐ BIB
              </h2>
            </div>
            <p className="text-xs text-zinc-600 mt-0.5">
              Hệ thống nhận diện thông minh tự động tìm kiếm toàn bộ khoảnh khắc cá nhân của bạn qua số BIB hoặc khuôn mặt
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-500">
            MÙA GIẢI 2026 // NHA TRANG
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SIMPLE, INTUITIVE & POWERFUL PERSONAL SEARCH BOX */}
        {/* ========================================================================= */}
        <div className="border-2 border-zinc-900 bg-zinc-50 p-4 sm:p-6 rounded-lg shadow-sm">
          
          {/* Header & Mode Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 pb-4 mb-4">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
                <span>CHỌN PHƯƠNG THỨC TÌM ẢNH CỦA BẠN</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Được đồng bộ tự động từ hơn 250.000+ tấm ảnh độ phân giải cao tại tất cả checkpoint
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="inline-flex items-center bg-zinc-200 p-1 rounded-md border border-zinc-300 font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  setSearchType('bib');
                  setIsScanning(false);
                }}
                className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                  searchType === 'bib'
                    ? 'bg-zinc-900 text-white font-bold shadow-xs'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Theo BIB / Họ tên</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSearchType('face');
                }}
                className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                  searchType === 'face'
                    ? 'bg-zinc-900 text-white font-bold shadow-xs'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Quét khuôn mặt (AI)</span>
              </button>
            </div>
          </div>

          {/* TAB 1: SEARCH BY BIB OR RUNNER NAME */}
          {searchType === 'bib' && (
            <div className="space-y-3">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearchByBib();
                }}
                className="flex flex-col sm:flex-row items-stretch gap-2.5"
              >
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Nhập số BIB (ví dụ: 42001, 21088, 98888) hoặc Họ tên đăng ký..."
                    className="w-full px-4 py-3 border-2 border-zinc-400 focus:border-zinc-950 rounded text-sm text-zinc-900 placeholder:text-zinc-400 outline-none bg-white font-mono shadow-xs transition-colors"
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-400 hover:text-zinc-700 px-1 py-0.5 rounded cursor-pointer"
                    >
                      Xóa
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-2 shrink-0 shadow-sm"
                >
                  <Search className="w-4 h-4" />
                  <span>TÌM ẢNH NGAY</span>
                </button>
              </form>

              {/* Quick Suggestion Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono text-zinc-600">
                <span className="text-[11px] text-zinc-500 font-semibold">Gợi ý thử nhanh:</span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('42001');
                    handleSearchByBib('42001');
                  }}
                  className="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-800 transition-colors cursor-pointer"
                >
                  BIB 42001 (Bùi Minh Đức)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('42101');
                    handleSearchByBib('42101');
                  }}
                  className="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-800 transition-colors cursor-pointer"
                >
                  BIB 42101 (Phạm Thu Hà)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('98888');
                    handleSearchByBib('98888');
                  }}
                  className="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-800 transition-colors cursor-pointer"
                >
                  BIB 98888 (Nguyễn Minh Khôi)
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SEARCH BY FACE (AI FACIAL RECOGNITION) */}
          {searchType === 'face' && (
            <div className="space-y-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />

              {/* Wireframe Dropzone / Upload Action Frame */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-zinc-400 hover:border-zinc-800 bg-white p-6 sm:p-8 rounded-lg text-center cursor-pointer transition-all hover:bg-zinc-50/50 group relative overflow-hidden"
              >
                {/* Schematic Background Crosshairs */}
                <div className="w-12 h-12 rounded-full bg-zinc-100 group-hover:bg-zinc-200 border border-zinc-300 flex items-center justify-center mx-auto mb-3 transition-colors">
                  <Upload className="w-5 h-5 text-zinc-800" />
                </div>
                <div className="text-sm font-bold text-zinc-900 font-mono">
                  BẤM HOẶC KÉO THẢ ẢNH CHÂN DUNG / SELFIE VÀO ĐÂY
                </div>
                <p className="text-xs text-zinc-500 max-w-md mx-auto mt-1 leading-relaxed">
                  Tải ảnh selfie rõ khuôn mặt để AI quét và trích xuất tất cả các góc máy chụp được bạn trên đường chạy Nha Trang
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 text-white rounded text-xs font-mono font-medium">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Chọn ảnh từ thiết bị</span>
                </div>
              </div>

              {/* Instant One-Click Demo Face Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-white border border-zinc-300 rounded text-xs font-mono">
                <span className="text-zinc-600">Hoặc thử nhanh mô phỏng quét AI:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerFaceScan('male')}
                    className="px-3 py-1 bg-zinc-100 hover:bg-zinc-900 hover:text-white border border-zinc-300 rounded text-zinc-800 font-medium transition-colors cursor-pointer"
                  >
                    Mô phỏng Runner Nam (42K)
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerFaceScan('female')}
                    className="px-3 py-1 bg-zinc-100 hover:bg-zinc-900 hover:text-white border border-zinc-300 rounded text-zinc-800 font-medium transition-colors cursor-pointer"
                  >
                    Mô phỏng Runner Nữ (21K)
                  </button>
                </div>
              </div>

              {/* Scanning Progress Overlay */}
              {isScanning && (
                <div className="p-4 bg-zinc-950 text-white rounded-lg border border-zinc-800 space-y-2 font-mono text-xs animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-bold text-zinc-200">
                      <Zap className="w-4 h-4 text-amber-400 animate-bounce" />
                      AI ĐANG ĐỐI SOÁT VECTOR KHUÔN MẶT TRÊN 250.000+ KHUNG HÌNH WIREFRAME...
                    </span>
                    <span>{scanProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-zinc-200 transition-all duration-200"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* PERSONAL SEARCH RESULTS DISPLAY - 100% WIREFRAME ARCHITECTURE */}
        {/* ========================================================================= */}
        {personalResult && (
          <div className="border border-zinc-900 bg-white rounded-lg p-5 sm:p-6 shadow-sm space-y-5 animate-in fade-in">
            
            {/* Runner Result Banner Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-4">
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded bg-zinc-100 border border-zinc-300 text-zinc-900 flex items-center justify-center font-mono font-black text-lg shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base sm:text-lg font-black font-mono text-zinc-950 uppercase tracking-tight">
                      {personalResult.runnerName}
                    </span>
                    <span className="px-2 py-0.5 bg-zinc-900 text-white rounded text-xs font-mono font-bold">
                      BIB #{personalResult.bib}
                    </span>
                    <span className="px-2 py-0.5 bg-zinc-100 text-zinc-800 border border-zinc-300 rounded text-xs font-mono font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-zinc-700" />
                      Độ khớp AI: 99%
                    </span>
                  </div>
                  <div className="text-xs font-mono text-zinc-500 mt-1 flex items-center gap-3 flex-wrap">
                    <span>Cự ly: <strong>{personalResult.distance}</strong></span>
                    <span>•</span>
                    <span>Thành tích về đích: <strong>{personalResult.finishTime}</strong></span>
                    <span>•</span>
                    <span>Pace: <strong>{personalResult.pace}</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Download All / Reset */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadAllZip}
                  className="px-4 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white rounded font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>TẢI TẤT CẢ KHUNG HÌNH (ZIP)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPersonalResult(null);
                    setSearchQuery('');
                  }}
                  className="p-2.5 border border-zinc-300 hover:border-zinc-950 text-zinc-600 hover:text-black rounded font-mono text-xs transition-colors cursor-pointer"
                  title="Tìm kiếm vận động viên khác"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Download feedback alert */}
            {downloadAllSuccess && (
              <div className="p-3 bg-zinc-100 border border-zinc-400 text-zinc-900 rounded text-xs font-mono flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-zinc-900" />
                  Mô phỏng nén và tạo gói tải về ({personalResult.photos.length} ảnh gốc HD kèm watermark chính thức)...
                </span>
                <span className="text-[11px] text-zinc-600">Dung lượng: ~42.5 MB</span>
              </div>
            )}

            {/* Found Photos Count */}
            <div className="flex items-center justify-between text-xs font-mono text-zinc-600">
              <span>
                Tìm thấy <strong className="text-zinc-900">{personalResult.photos.length}</strong> khung hình của VĐV trên đường đua (Dạng Wireframe):
              </span>
              <span className="text-zinc-500 hidden sm:inline">
                Độ phân giải chuẩn: 4000x2666 PX (3:2)
              </span>
            </div>

            {/* Photo Cards Grid - PURE WIREFRAME FORMAT */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {personalResult.photos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPersonalPhoto(photo)}
                  className="group border border-zinc-300 hover:border-zinc-950 bg-white rounded overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
                >
                  {/* Schematic Wireframe Viewport with diagonal lines & camera badge */}
                  <div className="relative aspect-[4/3] bg-zinc-100 border-b border-zinc-300 overflow-hidden flex items-center justify-center">
                    <WireframePlaceholder
                      className="w-full h-full"
                      showDiagonal={true}
                      icon={<Camera className="w-8 h-8 text-zinc-400 group-hover:text-zinc-700 transition-colors" />}
                      label={photo.tag}
                      sublabel={`FRAME #${photo.id.toUpperCase()}`}
                    />

                    {/* Checkpoint Tag */}
                    <div className="absolute top-2 left-2 bg-white/95 text-zinc-900 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-zinc-300 shadow-xs flex items-center gap-1">
                      <span>{photo.tag}</span>
                    </div>

                    {/* AI Match score */}
                    {photo.matchScore && (
                      <div className="absolute top-2 right-2 bg-zinc-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded shadow-xs">
                        {photo.matchScore}% KHỚP
                      </div>
                    )}

                    {/* Time Stamp */}
                    <div className="absolute bottom-2 left-2 bg-zinc-900/90 text-white text-[9px] font-mono px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5 text-zinc-300" />
                      <span>{photo.time}</span>
                    </div>

                    {/* Resolution badge */}
                    <div className="absolute bottom-2 right-2 bg-white/95 text-zinc-600 text-[9px] font-mono px-1.5 py-0.5 rounded border border-zinc-300">
                      4000x2666 PX
                    </div>

                    {/* Hover Zoom Prompt */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <div className="px-2.5 py-1 bg-white text-zinc-950 rounded text-[11px] font-mono font-bold shadow-md flex items-center gap-1.5 border border-zinc-400">
                        <Maximize2 className="w-3 h-3" />
                        <span>Xem chi tiết</span>
                      </div>
                    </div>
                  </div>

                  {/* Photo Metadata Caption */}
                  <div className="p-3 flex flex-col justify-between flex-1 bg-white">
                    <div>
                      <div className="text-xs font-bold text-zinc-900 line-clamp-1 group-hover:text-zinc-600 font-mono">
                        {photo.checkpoint}
                      </div>
                      <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                        {photo.exifInfo || 'Sony A7IV // 70-200mm'} • {photo.fileSize}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-100">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPersonalPhoto(photo);
                        }}
                        className="text-[11px] font-mono text-zinc-700 hover:text-black font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Xem thông số</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Mô phỏng tải ảnh gốc HD: ${photo.checkpoint} (${photo.fileSize})`);
                        }}
                        className="p-1 border border-zinc-300 hover:border-zinc-800 rounded text-zinc-700 hover:text-black cursor-pointer"
                        title="Tải ảnh này về máy"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* SECONDARY REFERENCE ALBUMS SECTION (BELOW - CLEAN & UNOBTRUSIVE) */}
        {/* ========================================================================= */}
        <div className="pt-4 border-t border-zinc-200 space-y-4">
          
          {/* Reference Album Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-zinc-700" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-800 font-mono">
                  ALBUM TỔNG HỢP THEO CHẶNG & KHU VỰC (THAM KHẢO)
                </h3>
              </div>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Kho ảnh lưu trữ chung dành cho khán giả và người thân muốn duyệt xem toàn bộ không khí giải đấu
              </p>
            </div>
            
            <div className="text-xs font-mono text-zinc-500">
              Tổng số: <strong className="text-zinc-900">{albums.length}</strong> folder album
            </div>
          </div>

          {/* Reference Albums Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {displayedAlbums.map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => onSelectPhoto(photo)}
                className="group border border-zinc-200 bg-white rounded overflow-hidden hover:border-zinc-800 transition-all cursor-pointer flex flex-col"
              >
                {/* Wireframe Photo Folder Frame */}
                <div className="relative aspect-4/3 bg-zinc-50 border-b border-zinc-200 overflow-hidden flex items-center justify-center">
                  <WireframePlaceholder
                    className="w-full h-full"
                    showDiagonal={true}
                    icon={<Folder className="w-7 h-7 text-zinc-400 group-hover:text-zinc-700 transition-colors" />}
                    label={photo.folderCode || `FOLDER #${index + 1}`}
                    sublabel={photo.tag}
                  />

                  {/* Top-left Folder Type Tag */}
                  <div className="absolute top-2 left-2 bg-white/95 text-zinc-800 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-zinc-200 shadow-xs flex items-center gap-1">
                    <FolderOpen className="w-2.5 h-2.5 text-zinc-500" />
                    <span>ALBUM</span>
                  </div>

                  {/* Photo count overlay */}
                  <div className="absolute bottom-2 right-2 bg-zinc-900/90 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded flex items-center gap-1 border border-zinc-700 shadow-xs">
                    <Camera className="w-3 h-3 text-zinc-300" />
                    <span>{(photo.photoCount || 1200).toLocaleString('vi-VN')} ảnh</span>
                  </div>
                </div>

                {/* Caption */}
                <div className="p-2.5 bg-white flex flex-col justify-between flex-1">
                  <div>
                    <div className="text-xs font-bold text-zinc-900 truncate group-hover:text-zinc-600 font-mono">
                      {photo.title}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono mt-0.5 truncate">
                      {photo.location}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-zinc-100 text-[10px] text-zinc-500 font-mono">
                    <span className="bg-zinc-100 px-1.5 py-0.2 rounded border border-zinc-200">{photo.category}</span>
                    <span className="font-bold text-zinc-700">{photo.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Toggle show all / collapse */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setShowAllAlbums(!showAllAlbums)}
              className="px-5 py-2 border border-zinc-300 hover:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700 transition-colors cursor-pointer"
            >
              {showAllAlbums ? 'Thu gọn danh sách album' : `Xem thêm album khác (${Math.max(0, albums.length - displayedAlbums.length)} folder)`}
            </button>
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* PERSONAL PHOTO WIREFRAME PREVIEW MODAL */}
      {/* ========================================================================= */}
      {selectedPersonalPhoto && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xs"
          onClick={() => setSelectedPersonalPhoto(null)}
        >
          <div 
            className="relative max-w-3xl w-full bg-zinc-950 border-2 border-zinc-700 rounded-lg overflow-hidden shadow-2xl flex flex-col font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900 text-white text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-white text-zinc-950 font-bold rounded text-[10px]">
                  {selectedPersonalPhoto.tag}
                </span>
                <span className="text-zinc-300">
                  {selectedPersonalPhoto.checkpoint}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPersonalPhoto(null)}
                className="p-1 border border-zinc-700 hover:border-white rounded text-zinc-400 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Wireframe Viewport with Technical Crosshairs */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[60vh] bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-zinc-800 p-6 select-none">
              {/* Schematic Diagonal & Grid Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none text-zinc-800" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                <circle cx="50%" cy="50%" r="80" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                <line x1="50%" y1="20%" x2="50%" y2="80%" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" />
                <line x1="20%" y1="50%" x2="80%" y2="50%" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" />
              </svg>

              {/* Viewfinder Corner Brackets */}
              <div className="absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-zinc-600" />
              <div className="absolute top-5 right-5 w-6 h-6 border-t-2 border-r-2 border-zinc-600" />
              <div className="absolute bottom-5 left-5 w-6 h-6 border-b-2 border-l-2 border-zinc-600" />
              <div className="absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-zinc-600" />

              {/* Center Technical Wireframe Specs */}
              <div className="relative z-10 text-center text-zinc-300 space-y-2 max-w-md">
                <div className="w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-400">
                  <Camera className="w-7 h-7" />
                </div>
                <div className="text-sm font-bold tracking-wider text-white uppercase">
                  {selectedPersonalPhoto.tag} // {selectedPersonalPhoto.checkpoint}
                </div>
                <div className="text-xs text-zinc-400">
                  KÍCH THƯỚC: 4000 x 2666 PX (3:2) • DUNG LƯỢNG: {selectedPersonalPhoto.fileSize}
                </div>
                <div className="text-[11px] text-zinc-500">
                  EXIF: {selectedPersonalPhoto.exifInfo || '70-200mm f/2.8 // 1/2000s // ISO 200'}
                </div>
                <div className="inline-block mt-2 px-3 py-1 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded text-[10px] font-bold">
                  [KHUNG HÌNH WIREFRAME // BẢN GỐC SẼ ĐƯỢC CHÈN WATERMARK KHI TẢI VỀ]
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 bg-zinc-950 border-t border-zinc-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <h4 className="text-sm font-bold text-white">
                  {selectedPersonalPhoto.checkpoint}
                </h4>
                <div className="text-zinc-400 mt-0.5">
                  Thời gian ghi nhận: {selectedPersonalPhoto.time} • Độ khớp: {selectedPersonalPhoto.matchScore}%
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => alert(`Mô phỏng tải ảnh gốc HD: ${selectedPersonalPhoto.checkpoint}`)}
                  className="px-4 py-2 bg-white hover:bg-zinc-200 text-zinc-950 font-bold uppercase rounded flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>TẢI FILE GỐC HD</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPersonalPhoto(null)}
                  className="px-3 py-2 border border-zinc-700 hover:border-zinc-400 text-zinc-300 rounded cursor-pointer transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
