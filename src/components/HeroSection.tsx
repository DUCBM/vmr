import React, { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, Share2, ChevronLeft, ChevronRight, Users, Trophy, Flag, Timer, Clock, Award, Compass, FileText, Camera, Maximize2, X, Sparkles, Eye, Check, QrCode } from 'lucide-react';
import { EventPhase, RacekitStatus } from '../types';

interface HeroSectionProps {
  onOpenRegister: (category?: string) => void;
  eventPhase?: EventPhase;
  racekitStatus?: RacekitStatus;
  onNavigateSection?: (sectionId: string) => void;
}

// 4 Cảnh sự kiện tiêu biểu, phù hợp xuyên suốt mọi giai đoạn của giải
const EVENT_PHOTO_SLIDES = [
  {
    id: 1,
    tabLabel: '01 // Xuất phát đêm',
    tag: 'START LINE // 03:00 AM',
    location: 'Quảng trường 2/4 • Đường Trần Phú',
    timeMoment: '03:00:00 SÁNG',
    title: 'BỪNG SÁNG VẠCH XUẤT PHÁT VEN BIỂN NHA TRANG',
    description: 'Hàng ngàn chân chạy đồng loạt bứt phá trong ánh đèn rực rỡ và tiếng reo hò cuồng nhiệt bên bờ vịnh biển.',
    imageUrl: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=1400&q=80',
    category: 'Vạch xuất phát',
    statsBadge: 'CỰ LY 42K & 21K',
    subtitle: 'Khởi đầu hành trình bứt phá giới hạn',
  },
  {
    id: 2,
    tabLabel: '02 // Bình minh đèo biển',
    tag: 'SCENIC ROUTE // BÌNH MINH',
    location: 'Cung đường biển • Đèo Lương Sơn',
    timeMoment: '05:15:00 SÁNG',
    title: 'CHINH PHỤC ĐÈO LƯƠNG SƠN ĐÓN BÌNH MINH',
    description: 'Cung đường ven biển độc đáo ngắm trọn vẹn khoảnh khắc mặt trời nhô lên từ đại dương bao la.',
    imageUrl: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1400&q=80',
    category: 'Cung đường biển',
    statsBadge: 'ĐỘ CAO +128M',
    subtitle: 'Đường chạy ven biển đẹp bậc nhất Việt Nam',
  },
  {
    id: 3,
    tabLabel: '03 // Về đích Finisher',
    tag: 'FINISH LINE // VINH QUANG',
    location: 'Thảm đỏ về đích • Quảng trường 2/4',
    timeMoment: '06:30 - 09:30',
    title: 'KHOẢNH KHẮC VỠ ÒA VỀ ĐÍCH & HUY CHƯƠNG',
    description: 'Những giọt mồ hôi tự hào, nụ cười hạnh phúc và tấm huy chương đúc nguyên khối trao tận tay mỗi chân chạy.',
    imageUrl: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=1400&q=80',
    category: 'Về đích & Trao giải',
    statsBadge: 'FINISHER MEDAL',
    subtitle: 'Biểu tượng vinh danh lòng kiên trì bền bỉ',
  },
  {
    id: 4,
    tabLabel: '04 // Ngày hội Expo',
    tag: 'COMMUNITY // EXPO FESTIVAL',
    location: 'Khu sự kiện Expo • Nha Trang',
    timeMoment: 'EXPO WEEKEND',
    title: 'NGÀY HỘI HỘI TỤ 10.000+ RUNNER TOÀN QUỐC',
    description: 'Không khí giao lưu náo nhiệt, nhận Racekit, trải nghiệm gian hàng công nghệ và kết nối cộng đồng chạy bộ.',
    imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1400&q=80',
    category: 'Expo & Cộng đồng',
    statsBadge: '10.000+ RUNNERS',
    subtitle: 'Bùng nổ đam mê cùng các câu lạc bộ chạy bộ',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenRegister,
  eventPhase = 'pre-race',
  racekitStatus = 'upcoming',
  onNavigateSection,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<typeof EVENT_PHOTO_SLIDES[0] | null>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Tự động chuyển slide sau mỗi 5.5 giây (Tự động tạm dừng khi người dùng hover chuột qua)
  useEffect(() => {
    if (isPlaying && !isHovered) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % EVENT_PHOTO_SLIDES.length);
      }, 5500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPlaying, isHovered, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % EVENT_PHOTO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + EVENT_PHOTO_SLIDES.length) % EVENT_PHOTO_SLIDES.length);
  };

  const activePhoto = EVENT_PHOTO_SLIDES[currentSlide];

  return (
    <section id="hero" className="w-full bg-white border-b border-zinc-300 py-5 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Main 2-Column Hero Grid: Items Stretch to Equal Height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Left Column: Event Overview & Registration Action Hub (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-zinc-300 bg-zinc-50 p-5 rounded">
            <div>
              {/* Top status bar */}
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-zinc-200">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-zinc-900 animate-pulse"></span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-900">
                    {eventPhase === 'post-race'
                      ? 'GIẢI ĐẤU ĐÃ KẾT THÚC // AIMS'
                      : eventPhase === 'prep-race'
                      ? 'GIAI ĐOẠN CHUẨN BỊ TỔ CHỨC // EXPO'
                      : 'GIẢI CHẠY QUỐC TẾ // AIMS'}
                  </span>
                </div>
                {eventPhase === 'post-race' ? (
                  <span className="text-[10px] font-mono font-bold text-zinc-900 bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded">
                    KẾT QUẢ CHÍNH THỨC
                  </span>
                ) : eventPhase === 'prep-race' ? (
                  <span className="text-[10px] font-mono font-bold text-zinc-900 bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded">
                    ĐÃ ĐÓNG CỔNG VÉ // EXPO
                  </span>
                ) : (
                  <span className="text-[10px] font-mono font-semibold text-zinc-600 bg-white border border-zinc-300 px-2 py-0.5 rounded">
                    GIAI ĐOẠN 1 // EARLY BIRD
                  </span>
                )}
              </div>

              {/* Race Title */}
              <div className="mt-3">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 leading-tight uppercase font-sans">
                  VnExpress Marathon
                </h1>
                <div className="text-xl sm:text-2xl font-black text-zinc-900 tracking-tight uppercase font-mono mt-0.5 flex items-center gap-2">
                  <span>NHA TRANG 2026</span>
                  <span className="text-[10px] font-mono font-normal bg-zinc-900 text-white px-2 py-0.5 rounded">
                    MÙA 4
                  </span>
                </div>
              </div>

              {/* Essential Race Specs Grid (2x2 Compact Matrix - Zero Wasted Space) */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="p-2.5 bg-white border border-zinc-200 rounded">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">
                    <Calendar className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Ngày thi đấu</span>
                  </div>
                  <div className="font-mono font-bold text-xs sm:text-sm text-zinc-900 mt-1">
                    24/08/2026 (CN)
                  </div>
                </div>

                <div className="p-2.5 bg-white border border-zinc-200 rounded">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">
                    <MapPin className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Địa điểm</span>
                  </div>
                  <div className="font-semibold text-xs sm:text-sm text-zinc-900 mt-1 truncate" title="Quảng trường 2/4, Nha Trang">
                    Quảng trường 2/4
                  </div>
                </div>

                <div className="p-2.5 bg-white border border-zinc-200 rounded">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">
                    <Award className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Tiêu chuẩn giải</span>
                  </div>
                  <div className="font-mono font-bold text-xs sm:text-sm text-zinc-900 mt-1">
                    Chứng nhận AIMS
                  </div>
                </div>

                <div className="p-2.5 bg-white border border-zinc-200 rounded">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">
                    <Clock className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Giờ xuất phát</span>
                  </div>
                  <div className="font-mono font-bold text-xs sm:text-sm text-zinc-900 mt-1">
                    03:00 - 05:30 Sáng
                  </div>
                </div>
              </div>

              {/* 4 Distances Quick Tag Strip */}
              <div className="mt-3 pt-3 border-t border-zinc-200">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 flex items-center justify-between">
                  <span>4 Cự ly thi đấu đạt chuẩn AIMS:</span>
                  <span className="text-zinc-700 font-bold">Chip-time</span>
                </div>
                <div className="grid grid-cols-4 gap-1 text-center font-mono">
                  <div className="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">
                    42K <span className="block text-[9px] font-normal text-zinc-500">COT 6h30</span>
                  </div>
                  <div className="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">
                    21K <span className="block text-[9px] font-normal text-zinc-500">COT 3h30</span>
                  </div>
                  <div className="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">
                    10K <span className="block text-[9px] font-normal text-zinc-500">COT 2h00</span>
                  </div>
                  <div className="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">
                    5K <span className="block text-[9px] font-normal text-zinc-500">COT 1h15</span>
                  </div>
                </div>
              </div>

              {/* Ticket Notice Box: Pre-race vs Prep-race vs Post-race */}
              {eventPhase === 'pre-race' ? (
                <div className="mt-3 bg-white border border-zinc-300 p-2.5 rounded flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-zinc-900 text-white text-[9px] font-mono font-bold rounded">
                      HOT
                    </span>
                    <span className="text-zinc-800 font-medium text-[11px]">
                      Giá vé Early Bird tiết kiệm đến <strong>30%</strong>
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 font-semibold">
                    Còn 14 ngày
                  </span>
                </div>
              ) : eventPhase === 'prep-race' ? (
                <div className="mt-3 bg-zinc-100 border border-zinc-300 p-2.5 rounded flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-zinc-900 text-white text-[9px] font-mono font-bold rounded">
                      {racekitStatus === 'distributing'
                        ? 'ĐANG PHÁT RACEKIT'
                        : racekitStatus === 'closed'
                        ? 'ĐÃ ĐÓNG CỔNG EXPO'
                        : 'ĐÃ ĐÓNG VÉ'}
                    </span>
                    <span className="text-zinc-800 font-medium text-[11px]">
                      {racekitStatus === 'distributing'
                        ? 'Hội chợ Expo mở cửa • Quét QR nhận Racekit tại Quảng trường 2/4'
                        : racekitStatus === 'closed'
                        ? 'Hết hạn nhận Racekit • Toàn đoàn chuẩn bị tập kết tại vạch xuất phát'
                        : 'Hết hạn bán vé • Chuẩn bị công tác tổ chức & Tra cứu số BIB'}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-900 font-bold bg-white border border-zinc-300 px-1.5 py-0.5 rounded">
                    {racekitStatus === 'distributing'
                      ? 'Quầy đang mở'
                      : racekitStatus === 'closed'
                      ? 'Xuất phát: 03:00'
                      : 'Lịch Expo: 22 - 23/08'}
                  </span>
                </div>
              ) : (
                <div className="mt-3 bg-zinc-100 border border-zinc-300 p-2.5 rounded flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-zinc-900 text-white text-[9px] font-mono font-bold rounded">
                      ĐÃ ĐÓNG CỔNG VÉ
                    </span>
                    <span className="text-zinc-700 font-medium text-[11px]">
                      Đã kết thúc bán vé • Hoàn thành giải đấu thành công và an toàn
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-900 font-bold bg-white border border-zinc-300 px-1.5 py-0.5 rounded">
                    100% Chip-time Live
                  </span>
                </div>
              )}
            </div>

            {/* Action Callouts */}
            <div className="mt-4 pt-3 border-t border-zinc-300">
              {eventPhase === 'pre-race' ? (
                <>
                  <button
                    id="btn-register-hero"
                    onClick={() => onOpenRegister('all')}
                    className="w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 border border-black font-mono"
                  >
                    <Flag className="w-4 h-4" />
                    <span>ĐĂNG KÝ CHẠY NGAY</span>
                  </button>

                  {/* Category Options */}
                  <div className="grid grid-cols-4 gap-1.5 mt-2 font-mono">
                    {[
                      { label: 'CÁ NHÂN', id: 'individual' },
                      { label: 'NHÓM -25%', id: 'group' },
                      { label: 'KUN KID', id: 'kun' },
                      { label: 'DOANH NGHIỆP', id: 'fpt' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onOpenRegister(item.id)}
                        className="py-1.5 px-1 bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-100 text-[10px] font-semibold text-zinc-800 uppercase rounded transition-colors text-center cursor-pointer truncate"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Fast links & Hotline */}
                  <div className="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-600">
                    <div className="flex items-center gap-2">
                      <a
                        href="#map"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateSection ? onNavigateSection('map') : document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="hover:text-zinc-900 underline underline-offset-2"
                      >
                        Sơ đồ đường đua
                      </a>
                      <span>•</span>
                      <a
                        href="#race-info"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateSection ? onNavigateSection('race-info') : document.getElementById('race-info')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="hover:text-zinc-900 underline underline-offset-2"
                      >
                        Thể lệ & Expo
                      </a>
                    </div>
                    <span className="font-mono text-zinc-500">
                      Hotline: <strong>0966.559.155</strong>
                    </span>
                  </div>
                </>
              ) : eventPhase === 'prep-race' ? (
                <>
                  <button
                    id="btn-hero-prep"
                    onClick={() => {
                      onNavigateSection ? onNavigateSection('prep-checkin') : document.getElementById('prep-checkin')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 border border-black font-mono"
                  >
                    <QrCode className="w-4 h-4 text-white" />
                    <span>
                      {racekitStatus === 'distributing'
                        ? 'CHECK-IN NHẬN RACEKIT TRỰC TIẾP'
                        : racekitStatus === 'closed'
                        ? 'TRA CỨU BIB & SƠ ĐỒ XUẤT PHÁT'
                        : 'TRA CỨU SỐ BIB & THÔNG TIN EXPO'}
                    </span>
                  </button>

                  {/* Fast Shortcuts for Prep Phase */}
                  <div className="grid grid-cols-4 gap-1.5 mt-2 font-mono">
                    {[
                      { label: 'TRA CỨU BIB', sectionId: 'prep-checkin' },
                      { label: 'LỊCH EXPO', sectionId: 'race-info' },
                      { label: 'ĐƯỜNG CHẠY', sectionId: 'map' },
                      { label: 'QUY ĐỊNH COT', sectionId: 'race-info' },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => {
                          onNavigateSection ? onNavigateSection(item.sectionId) : document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="py-1.5 px-1 bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-100 text-[10px] font-semibold text-zinc-800 uppercase rounded transition-colors text-center cursor-pointer truncate"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Fast links & Hotline for Prep-Race */}
                  <div className="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-600">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onNavigateSection ? onNavigateSection('prep-checkin') : document.getElementById('prep-checkin')?.scrollIntoView({ behavior: 'smooth' })}
                        className="hover:text-zinc-900 underline underline-offset-2 cursor-pointer"
                      >
                        Check-in QR
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => onNavigateSection ? onNavigateSection('race-info') : document.getElementById('race-info')?.scrollIntoView({ behavior: 'smooth' })}
                        className="hover:text-zinc-900 underline underline-offset-2 cursor-pointer"
                      >
                        Lịch nhận Kit
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => onNavigateSection ? onNavigateSection('map') : document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' })}
                        className="hover:text-zinc-900 underline underline-offset-2 cursor-pointer"
                      >
                        Trạm tiếp nước
                      </button>
                    </div>
                    <span className="font-mono text-zinc-500">
                      Hotline Expo: <strong>0966.559.155</strong>
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <button
                    id="btn-hero-results"
                    onClick={() => {
                      onNavigateSection ? onNavigateSection('results') : document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 border border-black font-mono"
                  >
                    <Trophy className="w-4 h-4 text-white" />
                    <span>TRA CỨU KẾT QUẢ & CHỨNG NHẬN E-CERTIFICATE</span>
                  </button>

                  {/* Fast Post-Race Shortcuts */}
                  <div className="grid grid-cols-4 gap-1.5 mt-2 font-mono">
                    {[
                      { label: 'TRA CỨU BIB', sectionId: 'results' },
                      { label: 'BXH PODIUM', sectionId: 'leaderboard' },
                      { label: 'ẢNH FINISHER', sectionId: 'photos' },
                      { label: 'SƠ ĐỒ ĐƯỜNG', sectionId: 'map' },
                    ].map((item) => (
                      <button
                        key={item.sectionId}
                        onClick={() => {
                          onNavigateSection ? onNavigateSection(item.sectionId) : document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="py-1.5 px-1 bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-100 text-[10px] font-semibold text-zinc-800 uppercase rounded transition-colors text-center cursor-pointer truncate"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Fast links & Hotline for Post-Race */}
                  <div className="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-600">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onNavigateSection ? onNavigateSection('results') : document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })}
                        className="hover:text-zinc-900 underline underline-offset-2 cursor-pointer"
                      >
                        Tra cứu kết quả
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => onNavigateSection ? onNavigateSection('photos') : document.getElementById('photos')?.scrollIntoView({ behavior: 'smooth' })}
                        className="hover:text-zinc-900 underline underline-offset-2 cursor-pointer"
                      >
                        Album ảnh AI
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => onNavigateSection ? onNavigateSection('leaderboard') : document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth' })}
                        className="hover:text-zinc-900 underline underline-offset-2 cursor-pointer"
                      >
                        BXH Chung cuộc
                      </button>
                    </div>
                    <span className="font-mono text-zinc-500">
                      Hỗ trợ kết quả: <strong>1900.633.003</strong>
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Event Photo Showcase Slider (7 cols) - Atmospheric, Inspirational & Phase-Agile */}
          <div 
            className="lg:col-span-7 flex flex-col justify-between border-2 border-zinc-800 bg-zinc-950 text-white rounded overflow-hidden relative shadow-sm"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >

            {/* Central Stage: Pure Wireframe Photography Viewport (Schematic Blueprint) */}
            <div 
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[340px] sm:min-h-[400px] overflow-hidden group cursor-pointer bg-zinc-950 select-none flex items-center justify-center flex-1"
              onClick={() => setLightboxImage(activePhoto)}
            >
              {/* Schematic Diagonal & Grid Crosshair Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none text-zinc-800/80" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                <circle cx="50%" cy="46%" r="80" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                <line x1="50%" y1="15%" x2="50%" y2="78%" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" />
                <line x1="20%" y1="46%" x2="80%" y2="46%" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" />
              </svg>

              {/* Viewfinder Corner Brackets */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-zinc-600 pointer-events-none" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-zinc-600 pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-zinc-600 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-zinc-600 pointer-events-none" />

              {/* Central Wireframe Watermark & Specs */}
              <div className="relative z-10 text-center text-zinc-400 space-y-1.5 pointer-events-none transform -translate-y-4">
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-400 group-hover:text-zinc-200 transition-colors shadow-inner">
                  <Camera className="w-7 h-7" />
                </div>
                <div className="font-mono text-xs font-bold text-zinc-300 tracking-wider uppercase">
                  [KHUNG ẢNH WIREFRAME // KHOẢNH KHẮC 0{currentSlide + 1}]
                </div>
                <div className="font-mono text-[10px] text-zinc-500">
                  TỶ LỆ 16:9 • 4000 x 2250 PX (PRINT READY)
                </div>
              </div>

              {/* Bottom Caption on Wireframe Viewport with Solid Contrast */}
              <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-black via-zinc-950/95 to-transparent z-10 pointer-events-none border-t border-zinc-800/60">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 text-zinc-300 font-mono text-[10px] rounded">
                    {activePhoto.tag}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    {activePhoto.timeMoment}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black font-mono tracking-tight text-white leading-tight">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-2 mt-1 font-sans max-w-xl">
                  {activePhoto.description}
                </p>
              </div>

              {/* Prev / Next Floating Arrows */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-black/70 hover:bg-black text-white border border-zinc-700 rounded-full transition-all opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-lg z-20"
                aria-label="Khung trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-black/70 hover:bg-black text-white border border-zinc-700 rounded-full transition-all opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-lg z-20"
                aria-label="Khung tiếp theo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Zoom hint on hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 bg-black/85 backdrop-blur-xs border border-zinc-600 rounded-full text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5 z-20">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Nhấn để xem chi tiết thông số</span>
              </div>
            </div>

            {/* Bottom Bar: 4 Interactive Wireframe Mini-Thumbnails & Counter (Click thumbnail to navigate) */}
            <div className="relative z-10 px-3 sm:px-4 py-3 border-t border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              
              {/* 4 Mini Wireframe Thumbnails */}
              <div className="grid grid-cols-4 gap-2 w-full sm:w-auto">
                {EVENT_PHOTO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentSlide(idx);
                    }}
                    className={`relative rounded overflow-hidden aspect-[16/9] w-full sm:w-20 border transition-all cursor-pointer flex flex-col justify-between p-1.5 font-mono ${
                      currentSlide === idx
                        ? 'bg-zinc-800 border-white ring-2 ring-white/50 shadow-sm'
                        : 'bg-zinc-900 border-zinc-800 opacity-60 hover:opacity-100 hover:border-zinc-600'
                    }`}
                  >
                    {/* Schematic diagonal lines in thumbnail */}
                    <div className="absolute inset-0 pointer-events-none opacity-20">
                      <svg className="w-full h-full text-zinc-400" xmlns="http://www.w3.org/2000/svg">
                        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                      </svg>
                    </div>
                    <div className="relative z-10 flex items-center justify-between text-[9px]">
                      <span className="font-bold text-white">0{idx + 1}</span>
                      <Camera className="w-2.5 h-2.5 text-zinc-400" />
                    </div>
                    <div className="relative z-10 text-[8px] font-bold text-zinc-300 truncate text-left">
                      {slide.category}
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation Counter & Prev/Next */}
              <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-3 text-zinc-400 font-mono text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-bold text-sm">0{currentSlide + 1}</span>
                  <span>/</span>
                  <span>0{EVENT_PHOTO_SLIDES.length}</span>
                  {isHovered && (
                    <span className="text-[9px] uppercase tracking-wider text-amber-300 font-mono ml-1 px-1.5 py-0.5 bg-amber-950/80 border border-amber-700/60 rounded">
                      PAUSED
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      prevSlide();
                    }}
                    className="p-1.5 border border-zinc-800 hover:border-zinc-400 bg-zinc-900 rounded text-zinc-300 hover:text-white cursor-pointer transition-colors"
                    aria-label="Slide trước"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      nextSlide();
                    }}
                    className="p-1.5 border border-zinc-800 hover:border-zinc-400 bg-zinc-900 rounded text-zinc-300 hover:text-white cursor-pointer transition-colors"
                    aria-label="Slide tiếp theo"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Lightbox Fullscreen Wireframe Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
          onClick={() => setLightboxImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-zinc-950 border-2 border-zinc-700 rounded-lg overflow-hidden shadow-2xl flex flex-col font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900 text-white text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-white text-zinc-950 font-bold rounded text-[10px]">
                  {lightboxImage.tag}
                </span>
                <span className="text-zinc-400">
                  {lightboxImage.location}
                </span>
              </div>
              <button
                onClick={() => setLightboxImage(null)}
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
                  {lightboxImage.tag} // {lightboxImage.location}
                </div>
                <div className="text-xs text-zinc-400">
                  KÍCH THƯỚC: 4000 x 2250 PX (16:9) • KHUNG HÌNH KỸ THUẬT
                </div>
                <div className="text-[11px] text-zinc-500">
                  THỜI ĐIỂM: {lightboxImage.timeMoment} • {lightboxImage.category}
                </div>
              </div>
            </div>

            {/* Modal Caption */}
            <div className="p-4 bg-zinc-950 border-t border-zinc-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  {lightboxImage.title}
                </h4>
                <p className="text-zinc-400 mt-1 max-w-xl font-sans">
                  {lightboxImage.description}
                </p>
              </div>
              <button
                onClick={() => setLightboxImage(null)}
                className="px-4 py-2 border border-zinc-700 hover:border-zinc-400 text-zinc-300 rounded cursor-pointer transition-colors shrink-0"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
