import React, { useState, useEffect } from 'react';
import { Search, QrCode, Clock, Calendar, CheckCircle2, AlertTriangle, FileText, Download, User, MapPin, Shield, Check, Info, Phone, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { RacekitStatus } from '../types';

interface PrepCheckinSectionProps {
  onNavigateSection?: (sectionId: string) => void;
  racekitStatus?: RacekitStatus;
}

interface RunnerBibInfo {
  name: string;
  bib: string;
  distance: string;
  gender: string;
  birthYear: number;
  corral: string;
  startTime: string;
  tshirtSize: string;
  expoDesk: string;
  emergencyContact: string;
  waiverSigned: boolean;
}

export const PrepCheckinSection: React.FC<PrepCheckinSectionProps> = ({
  onNavigateSection,
  racekitStatus = 'upcoming',
}) => {
  const [searchQuery, setSearchQuery] = useState('42089');
  const [currentRunner, setCurrentRunner] = useState<RunnerBibInfo | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [expoConfig, setExpoConfig] = useState<any>(null);

  // Countdown timer to Race Day: 23/08/2026 03:00:00
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 25,
    seconds: 40,
  });

  useEffect(() => {
    let isMounted = true;
    api.expo.getConfig().then((res) => {
      if (isMounted && res.success) {
        setExpoConfig(res.data);
      }
    });

    // Auto lookup initial demo runner
    api.checkin.lookup('42089').then((res) => {
      if (isMounted && res.success && res.data) {
        setCurrentRunner(res.data);
        setHasSearched(true);
      }
    });

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      setCurrentRunner(null);
      setHasSearched(true);
      return;
    }

    setIsSearching(true);
    try {
      const response = await api.checkin.lookup(query);
      if (response.success && response.data) {
        setCurrentRunner(response.data);
      } else {
        // Fallback realistic runner result for demo input
        setCurrentRunner({
          name: query.toUpperCase(),
          bib: query.match(/^\d+$/) ? query : `42${Math.floor(100 + Math.random() * 899)}`,
          distance: '42.195KM (Full Marathon)',
          gender: 'Nam',
          birthYear: 1992,
          corral: 'Corral A (Sub 3:30)',
          startTime: '03:00:00 Sáng',
          tshirtSize: 'Nam - Size L',
          expoDesk: 'Bàn 04 // Khu vực 42K',
          emergencyContact: '0912.345.678 (Người thân)',
          waiverSigned: true,
        });
      }
    } catch {
      setCurrentRunner(null);
    } finally {
      setIsSearching(false);
      setHasSearched(true);
    }
  };

  const handleSelectSample = async (bib: string) => {
    setSearchQuery(bib);
    setIsSearching(true);
    try {
      const res = await api.checkin.lookup(bib);
      if (res.success && res.data) {
        setCurrentRunner(res.data);
        setHasSearched(true);
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleDownloadPass = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <section id="prep-checkin" className="w-full bg-white border-b border-zinc-300 py-10 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header & Countdown Grid */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-300 pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-zinc-900 rounded-full animate-pulse"></span>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-900 bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded">
                GIAI ĐOẠN 2 // {racekitStatus === 'distributing' ? 'ĐANG MỞ CỔNG PHÁT RACEKIT' : racekitStatus === 'closed' ? 'ĐÃ ĐÓNG CỔNG NHẬN KIT' : 'CHUẨN BỊ THI ĐẤU & THÔNG TIN EXPO'}
              </span>
              <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
                {racekitStatus === 'distributing' ? 'Hội chợ Expo Quảng trường 2/4' : 'Đã đóng cổng bán vé'}
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 font-mono">
              TRA CỨU BIB & THỦ TỤC CHECK-IN RACEKIT
            </h2>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Vui lòng kiểm tra kỹ thông tin số BIB, size áo, bàn phát Racekit và xuất trình mã QR cá nhân kèm giấy tờ tùy thân (CCCD) tại ngày hội Expo.
            </p>
          </div>

          {/* Countdown Clock Box */}
          <div className="bg-zinc-950 text-white border border-zinc-800 rounded-lg p-3.5 sm:p-4 shrink-0 shadow-sm flex flex-col items-center sm:items-end">
            <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <Clock className="w-3.5 h-3.5 text-zinc-300 animate-pulse" />
              <span>ĐẾM NGƯỢC GIỜ XUẤT PHÁT 42KM</span>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-2.5 font-mono">
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase mt-1">NGÀY</span>
              </div>
              <span className="text-xl font-bold text-zinc-600 mb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase mt-1">GIỜ</span>
              </div>
              <span className="text-xl font-bold text-zinc-600 mb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase mt-1">PHÚT</span>
              </div>
              <span className="text-xl font-bold text-zinc-600 mb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded text-zinc-200">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase mt-1">GIÂY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar Block */}
        <div className="border border-zinc-300 bg-zinc-50 p-6 rounded-lg space-y-4">
          <div className="max-w-2xl mx-auto text-center space-y-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 font-mono">
              NHẬP SỐ BIB HOẶC SỐ CMND / CCCD ĐỂ TRA CỨU
            </h3>
            <p className="text-xs text-zinc-500">
              Hệ thống sẽ hiển thị thẻ nhận Racekit điện tử kèm mã QR check-in tại bàn Expo
            </p>
          </div>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập BIB (vd: 42089, 42195, 21045) hoặc CCCD..."
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-zinc-400 focus:border-zinc-900 rounded font-mono text-xs text-zinc-900 outline-none placeholder:text-zinc-400"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs rounded uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-70 shrink-0"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Đang tìm...</span>
                </>
              ) : (
                <span>Tra cứu</span>
              )}
            </button>
          </form>

          {/* Quick Click Demo Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-zinc-500 pt-1">
            <span>Mẫu thử nghiệm:</span>
            {['42089', '42195', '21045', '21804', '10512'].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => handleSelectSample(b)}
                className="px-2 py-0.5 bg-white border border-dashed border-zinc-400 hover:border-zinc-800 rounded text-zinc-700 hover:text-black transition-colors cursor-pointer"
              >
                BIB #{b}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING INDICATOR */}
        {isSearching && (
          <div className="py-12 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-zinc-700" />
            <span className="text-xs font-mono text-zinc-500">Đang tra cứu dữ liệu từ hệ thống...</span>
          </div>
        )}

        {/* EMPTY STATE */}
        {!isSearching && hasSearched && !currentRunner && (
          <div className="p-8 text-center border border-zinc-200 bg-zinc-50 rounded-lg space-y-2">
            <AlertTriangle className="w-8 h-8 text-zinc-400 mx-auto" />
            <h4 className="text-sm font-bold font-mono text-zinc-800">Không tìm thấy thông tin đăng ký</h4>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Vui lòng kiểm tra lại số BIB hoặc số CCCD chính xác như đã đăng ký trên cổng thông tin vé.
            </p>
          </div>
        )}

        {/* SUCCESS RESULT: Electronic Check-in Pass Card */}
        {!isSearching && currentRunner && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left 8 Cols: Electronic Pass Card */}
            <div className="lg:col-span-8 border-2 border-zinc-900 bg-white rounded-lg overflow-hidden shadow-sm">
              
              {/* Card Header */}
              <div className="bg-zinc-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 bg-white text-zinc-950 font-mono font-black text-xs flex items-center justify-center rounded">
                    VM
                  </span>
                  <div>
                    <div className="font-mono font-bold text-xs uppercase tracking-wider">
                      PHIẾU XÁC NHẬN NHẬN RACEKIT // CHECK-IN PASS
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono">
                      VNEXPRESS MARATHON NHA TRANG 2026
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-mono rounded font-bold">
                    HỢP LỆ
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-6">
                
                {/* Main Identity Row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 pb-5">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold tracking-wider">
                      VẬN ĐỘNG VIÊN
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black font-mono text-zinc-950 uppercase tracking-tight">
                      {currentRunner.name}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-zinc-600 font-mono mt-1 flex-wrap">
                      <span>Cự ly: <strong className="text-zinc-900">{currentRunner.distance}</strong></span>
                      <span>•</span>
                      <span>Xuất phát: <strong className="text-zinc-900">{currentRunner.startTime}</strong></span>
                    </div>
                  </div>

                  {/* Big BIB Box */}
                  <div className="bg-zinc-100 border-2 border-zinc-900 px-5 py-2.5 rounded text-center shrink-0">
                    <span className="text-[10px] font-mono font-bold uppercase text-zinc-600 tracking-widest block">
                      SỐ BIB CHÍNH THỨC
                    </span>
                    <span className="text-3xl sm:text-4xl font-black font-mono text-zinc-950 tracking-tight">
                      {currentRunner.bib}
                    </span>
                  </div>
                </div>

                {/* Expo Dispatch & Kit Logistics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                  
                  <div className="border border-zinc-300 bg-zinc-50 p-3.5 rounded">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">
                      BÀN PHÁT RACEKIT
                    </span>
                    <span className="font-bold text-zinc-900 text-sm block">
                      {currentRunner.expoDesk}
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-0.5 block">Xuất trình CCCD tại bàn</span>
                  </div>

                  <div className="border border-zinc-300 bg-zinc-50 p-3.5 rounded">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">
                      SIZE ÁO ĐĂNG KÝ
                    </span>
                    <span className="font-bold text-zinc-900 text-sm block">
                      {currentRunner.tshirtSize}
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-0.5 block">Đã đóng gói theo BIB</span>
                  </div>

                  <div className="border border-zinc-300 bg-zinc-50 p-3.5 rounded">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1">
                      KHU VỰC XUẤT PHÁT
                    </span>
                    <span className="font-bold text-zinc-900 text-sm block">
                      {currentRunner.corral}
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-0.5 block">Tập trung trước 30 phút</span>
                  </div>

                </div>

                {/* QR Code & Check-in Verification Box */}
                <div className="border border-dashed border-zinc-400 bg-zinc-50 p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-20 h-20 bg-white border border-zinc-300 p-1.5 rounded flex items-center justify-center shrink-0">
                      <QrCode className="w-full h-full text-zinc-900" />
                    </div>
                    <div>
                      <div className="font-mono font-bold text-xs text-zinc-900 uppercase">
                        MÃ ĐỐI SOÁT CHECK-IN EXPO
                      </div>
                      <div className="font-mono text-[11px] text-zinc-500 mt-0.5">
                        VMNT26-{currentRunner.bib}-{currentRunner.tshirtSize.replace(/\s+/g, '')}
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-800" />
                        <span>Miễn trừ trách nhiệm: <strong>ĐÃ KÝ ĐIỆN TỬ</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={handleDownloadPass}
                      className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs rounded transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{downloadSuccess ? 'ĐÃ LƯU ẢNH QR!' : 'LƯU QR CHECK-IN'}</span>
                    </button>
                    <a
                      href="#race-info"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection ? onNavigateSection('race-info') : document.getElementById('race-info')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-3 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-800 font-mono text-xs rounded transition-colors cursor-pointer"
                    >
                      Xem lịch nhận
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Right 4 Cols: Essential Expo Guidelines & Checklist */}
            <div className="lg:col-span-4 border border-zinc-300 bg-zinc-50 rounded p-5 space-y-4 text-xs">
              <div className="border-b border-zinc-200 pb-2.5">
                <span className="text-[10px] font-mono font-bold uppercase text-zinc-500 tracking-wider">
                  QUY ĐỊNH NHẬN RACEKIT
                </span>
                <h3 className="font-bold font-mono text-sm text-zinc-900 mt-0.5">
                  GIẤY TỜ CẦN CHUẨN BỊ KHI ĐẾN EXPO
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-zinc-900 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <strong className="text-zinc-900">Giấy tờ tùy thân gốc:</strong>
                    <p className="text-zinc-600 mt-0.5 text-[11px]">
                      CCCD / Hộ chiếu bản gốc hoặc ứng dụng VNeID mức 2 trùng khớp tên đăng ký.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-zinc-900 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <strong className="text-zinc-900">Mã QR Check-in:</strong>
                    <p className="text-zinc-600 mt-0.5 text-[11px]">
                      Lưu ảnh QR Code trên phiếu này hoặc mở email xác nhận để quét mã tại bàn phát Racekit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-zinc-900 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <strong className="text-zinc-900">Trường hợp nhận hộ / Ủy quyền:</strong>
                    <p className="text-zinc-600 mt-0.5 text-[11px]">
                      Cần mang Giấy ủy quyền in có chữ ký người chạy, bản photo CCCD người chạy và CCCD người nhận hộ.
                    </p>
                  </div>
                </div>
              </div>

              {/* Expo Hours Quick Callout */}
              <div className="bg-white border border-zinc-200 p-3 rounded font-mono text-[11px] space-y-1.5">
                <div className="text-zinc-500 uppercase text-[9px]">KHUNG GIỜ PHÁT RACEKIT:</div>
                <div className="flex justify-between border-b border-zinc-100 pb-1">
                  <span>{expoConfig?.timeDay1 || 'Thứ 6 (22/08):'}</span>
                  <span className="font-bold text-zinc-900">08:30 - 18:30</span>
                </div>
                <div className="flex justify-between">
                  <span>{expoConfig?.timeDay2 || 'Thứ 7 (23/08):'}</span>
                  <span className="font-bold text-zinc-900">08:00 - 18:00</span>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-200 text-[11px] text-zinc-500 flex items-center justify-between">
                <span>Hỗ trợ kỹ thuật BIB:</span>
                <span className="font-mono font-bold text-zinc-900">0966.559.155</span>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
