import React, { useState, useRef, useEffect } from 'react';
import { Phone, User, Globe, ExternalLink, Menu, X, ChevronRight, ShoppingBag, ShieldCheck, Archive, ChevronDown, Check } from 'lucide-react';
import { api } from '../services/api';
import { EventPhase, RacekitStatus, UserProfile, MarathonEventCity } from '../types';

interface HeaderProps {
  activeCity: string;
  setActiveCity: (city: string) => void;
  onNavigateSection: (sectionId: string) => void;
  wireframeGrid: boolean;
  setWireframeGrid: (val: boolean) => void;
  eventPhase: EventPhase;
  setEventPhase: (phase: EventPhase) => void;
  racekitStatus?: RacekitStatus;
  setRacekitStatus?: (status: RacekitStatus) => void;
  currentUser?: UserProfile | null;
  onOpenAuth: () => void;
  cartCount?: number;
  onOpenCart: () => void;
  onOpenRegister?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCity,
  setActiveCity,
  onNavigateSection,
  wireframeGrid,
  setWireframeGrid,
  eventPhase,
  setEventPhase,
  racekitStatus = 'upcoming',
  setRacekitStatus,
  currentUser = null,
  onOpenAuth,
  cartCount = 0,
  onOpenCart,
  onOpenRegister,
}) => {
  const [lang, setLang] = useState<'VN' | 'EN'>('VN');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hideCompletedRaces, setHideCompletedRaces] = useState<boolean>(true);
  const [showCompletedDropdown, setShowCompletedDropdown] = useState<boolean>(false);
  const [mobileCompletedOpen, setMobileCompletedOpen] = useState<boolean>(false);
  const completedDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        completedDropdownRef.current &&
        !completedDropdownRef.current.contains(event.target as Node)
      ) {
        setShowCompletedDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [cities, setCities] = useState<MarathonEventCity[]>([]);
  const [loadingCities, setLoadingCities] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    api.events.getAll().then((res) => {
      if (isMounted && res.success) {
        setCities(res.data);
        setLoadingCities(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const activeAndUpcomingCities = cities.filter((city) => !city.isCompleted);
  const completedCities = cities.filter((city) => city.isCompleted);
  const currentCityData = cities.find((city) => city.id === activeCity) || cities[0];
  const displayedCities = hideCompletedRaces ? activeAndUpcomingCities : cities;

  return (
    <header className="w-full border-b border-zinc-300 bg-white relative z-20">
      {/* Wireframe inspection mode bar */}
      <div className="bg-zinc-900 text-zinc-200 text-xs px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse"></span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
            WIREFRAME SCHEMATIC // VNEXPRESS MARATHON
          </span>
        </div>

        {/* Phase Lifecycle Switcher - 3 Lifecycle Phases */}
        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-[10px] font-mono text-zinc-400">
            VÒNG ĐỜI GIẢI:
          </span>
          <div className="flex items-center bg-zinc-950 border border-zinc-700 p-0.5 rounded text-[10px] sm:text-[11px] font-mono">
            <button
              onClick={() => setEventPhase('pre-race')}
              title="Giai đoạn 1: Mở bán vé, bảng giá, sơ đồ đường chạy"
              className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                eventPhase === 'pre-race'
                  ? 'bg-white text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              1. Trước giải (Bán vé)
            </button>
            <button
              onClick={() => setEventPhase('prep-race')}
              title="Giai đoạn 2: Đã đóng vé, chuẩn bị công tác tổ chức, nhận Racekit & Expo"
              className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                eventPhase === 'prep-race'
                  ? 'bg-white text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              2. Chuẩn bị (Đóng vé)
            </button>
            <button
              onClick={() => setEventPhase('post-race')}
              title="Giai đoạn 3: Tra cứu BIB, bục podium, chứng nhận e-certificate & ảnh AI"
              className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                eventPhase === 'post-race'
                  ? 'bg-white text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              3. Sau giải (Kết quả)
            </button>
          </div>

          {/* Expo / Racekit Status selector when in prep-race phase */}
          {eventPhase === 'prep-race' && setRacekitStatus && (
            <div className="hidden xl:flex items-center gap-1.5 ml-2 pl-2 border-l border-zinc-700 text-[10px] font-mono">
              <span className="text-zinc-400">TRẠNG THÁI EXPO:</span>
              <div className="flex items-center bg-zinc-950 border border-zinc-700 rounded p-0.5">
                <button
                  onClick={() => setRacekitStatus('upcoming')}
                  title="Chưa đến ngày mở phát Racekit (Lịch 22-23/08): Đang đóng vé, chuẩn bị công tác tổ chức, VĐV tra cứu BIB"
                  className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                    racekitStatus === 'upcoming'
                      ? 'bg-white text-zinc-950 font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Chưa mở phát (Mặc định)
                </button>
                <button
                  onClick={() => setRacekitStatus('distributing')}
                  title="Đang trong khung giờ Expo: Mở quầy phát trực tiếp tại Quảng trường 2/4"
                  className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                    racekitStatus === 'distributing'
                      ? 'bg-white text-zinc-950 font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Đang phát Racekit
                </button>
                <button
                  onClick={() => setRacekitStatus('closed')}
                  title="Đã đóng quầy Expo: Hết thời gian nhận kit, chuẩn bị xuất phát"
                  className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                    racekitStatus === 'closed'
                      ? 'bg-white text-zinc-950 font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Đã đóng quầy
                </button>
              </div>
            </div>
          )}

          {/* Tùy chọn ẩn giải đã kết thúc khỏi menu chính */}
          <div className="hidden lg:flex items-center gap-1.5 ml-2 pl-2 border-l border-zinc-700 text-[10px] font-mono">
            <span className="text-zinc-400">GIẢI ĐÃ KẾT THÚC:</span>
            <button
              onClick={() => setHideCompletedRaces(!hideCompletedRaces)}
              title="Chế độ tự động chuyển các giải đã kết thúc khỏi menu chính sang khu vực lưu trữ"
              className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                hideCompletedRaces
                  ? 'bg-zinc-800 text-zinc-300 font-bold border border-zinc-600'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {hideCompletedRaces ? `✓ Đã OFF ở menu (${completedCities.length} giải)` : 'Đang hiện tất cả'}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <label className="flex items-center gap-1.5 cursor-pointer hover:text-white select-none">
            <input
              type="checkbox"
              checked={wireframeGrid}
              onChange={(e) => setWireframeGrid(e.target.checked)}
              className="accent-zinc-500 rounded text-xs cursor-pointer"
            />
            <span>Lưới Blueprint</span>
          </label>
        </div>
      </div>

      {/* Main Top Header Bar */}
      <div className="bg-zinc-950 text-white px-4 lg:px-8 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo Wireframe */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-9 h-9 border border-zinc-400 flex items-center justify-center bg-zinc-900 text-white font-black text-sm tracking-tighter">
                VM
              </div>
              <div>
                <div className="text-sm font-bold tracking-tight leading-tight uppercase font-mono">
                  VnExpress Marathon
                </div>
                <div className="text-[10px] text-zinc-400 tracking-wider">VIETNAM MARATHON SERIES</div>
              </div>
            </div>
          </div>

          {/* Top Utility Links */}
          <div className="hidden md:flex items-center gap-5 text-xs text-zinc-300">
            <button
              onClick={() => onNavigateSection('sponsors')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Mời hợp tác
            </button>
            <button
              onClick={() => onNavigateSection('photos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Thư viện ảnh
            </button>
            <button
              onClick={() => onNavigateSection('race-info')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Câu hỏi thường gặp
            </button>
            <button
              onClick={() => onNavigateSection('race-info')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Hướng dẫn
            </button>

            <div className="h-4 w-px bg-zinc-800" />

            <div className="flex items-center gap-1.5 text-zinc-300">
              <Phone className="w-3.5 h-3.5 text-zinc-400" />
              <span className="font-mono text-xs">0966559155</span>
            </div>

            <div className="flex items-center gap-1 border border-zinc-700 px-2 py-0.5 rounded text-[11px]">
              <Globe className="w-3 h-3 text-zinc-400" />
              <button
                onClick={() => setLang('VN')}
                className={`px-1 py-0.2 rounded ${lang === 'VN' ? 'font-bold text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
              >
                VN
              </button>
              <span className="text-zinc-600">|</span>
              <button
                onClick={() => setLang('EN')}
                className={`px-1 py-0.2 rounded ${lang === 'EN' ? 'font-bold text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
              >
                EN
              </button>
            </div>

            {/* Cart Icon Button (Icon only) */}
            <button
              onClick={onOpenCart}
              className="relative p-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-400 rounded text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="Xem giỏ hàng & quản lý vé"
              aria-label="Giỏ hàng"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white font-mono font-bold text-[10px] flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Avatar with Green Dot Indicator OR Login Button */}
            {currentUser ? (
              <button
                onClick={onOpenAuth}
                className="relative group p-0.5 rounded-full hover:ring-2 hover:ring-zinc-400 transition-all cursor-pointer shrink-0"
                title={`${currentUser.name} - Đã đăng nhập (Bấm để xem thông tin / Đăng xuất)`}
                aria-label="Tài khoản cá nhân"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 text-white font-mono font-bold text-xs flex items-center justify-center border border-zinc-600 overflow-hidden shadow-xs">
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs">
                      {currentUser.name.split(' ').slice(-1)[0].charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                {/* Chấm xanh trạng thái đã đăng nhập */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-400 text-zinc-200 hover:text-white px-2.5 py-1.5 rounded text-xs cursor-pointer transition-colors font-mono"
                title="Đăng nhập / Đăng ký"
              >
                <User className="w-3.5 h-3.5" />
                <span>Đăng nhập</span>
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 border border-zinc-700 text-zinc-300 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Multi-City Event Selector Ribbon */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs">
          <div className="flex items-center divide-x divide-zinc-800 overflow-x-auto scrollbar-thin py-0.5">
            <div className="py-2.5 pr-4 flex items-center gap-2 shrink-0">
              <span className="font-bold text-zinc-100 uppercase tracking-widest text-[11px] font-mono">
                2026
              </span>
            </div>

            {/* Các giải đang mở hoặc sắp diễn ra (Hiển thị chính trên thanh menu) */}
            {displayedCities.map((city) => {
              const isSelected = activeCity === city.id || (city.active && activeCity === '');
              return (
                <button
                  key={city.id}
                  onClick={() => setActiveCity(city.id)}
                  className={`px-3.5 py-2 text-center transition-colors cursor-pointer flex flex-col items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-zinc-800 text-white border-b-2 border-white font-semibold'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  <span className="text-[11px] uppercase tracking-wide leading-tight whitespace-nowrap">
                    {city.name}
                  </span>
                  <span className="text-[9px] font-mono text-zinc-400 mt-0.5">{city.date}</span>
                </button>
              );
            })}

            {/* Nếu đang xem 1 giải đã kết thúc (khi hideCompletedRaces = true), hiển thị chip lưu trữ tạm thời */}
            {hideCompletedRaces && currentCityData?.isCompleted && (
              <div className="px-3 py-1.5 bg-zinc-950/90 border-b-2 border-zinc-600 flex items-center gap-2 text-zinc-300 shrink-0">
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 font-mono uppercase">
                  Đang xem lưu trữ
                </span>
                <span className="text-[11px] font-mono font-bold text-white uppercase">
                  {currentCityData.name} ({currentCityData.date})
                </span>
              </div>
            )}
          </div>

          {/* VỊ TRÍ KHÔNG NỔI BẬT: NÚT XỔ XUỐNG DÀNH CHO CÁC GIẢI ĐÃ KẾT THÚC */}
          {hideCompletedRaces && completedCities.length > 0 && (
            <div className="relative shrink-0 ml-3 py-1" ref={completedDropdownRef}>
              <button
                onClick={() => setShowCompletedDropdown(!showCompletedDropdown)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-mono text-zinc-400 hover:text-zinc-200 bg-zinc-950/60 hover:bg-zinc-800/80 border border-zinc-800 transition-colors cursor-pointer"
                title="Các giải đấu đã hoàn thành trong năm 2026 (Xem kết quả & ảnh lưu trữ)"
              >
                <Archive className="w-3.5 h-3.5 text-zinc-400" />
                <span className="hidden sm:inline">Giải đã kết thúc</span>
                <span className="sm:hidden">Đã xong</span>
                <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 text-[10px] font-bold">
                  {completedCities.length}
                </span>
                <ChevronDown className={`w-3 h-3 text-zinc-400 transition-transform ${showCompletedDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Popover / Dropdown các giải đã kết thúc: Thiết kế tối giản, thanh lịch, không nổi bật */}
              {showCompletedDropdown && (
                <div className="absolute right-0 top-full mt-1.5 w-72 bg-zinc-950 border border-zinc-800 rounded-md shadow-2xl py-2 z-50">
                  <div className="px-3 py-1 border-b border-zinc-800/80 text-[10px] font-mono uppercase text-zinc-400 flex items-center justify-between">
                    <span>LƯU TRỮ GIẢI ĐÃ KẾT THÚC (2026)</span>
                    <span className="text-[9px] text-zinc-400">{completedCities.length} giải</span>
                  </div>
                  <div className="py-1">
                    {completedCities.map((city) => {
                      const isCur = activeCity === city.id;
                      return (
                        <button
                          key={city.id}
                          onClick={() => {
                            setActiveCity(city.id);
                            setShowCompletedDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                            isCur
                              ? 'bg-zinc-900 text-white font-bold border-l-2 border-zinc-500'
                              : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-zinc-300">{city.name}</span>
                              <span className="text-[9px] px-1 py-0.2 bg-zinc-900 text-zinc-400 rounded font-mono">
                                ĐÃ DIỄN RA
                              </span>
                            </div>
                            <div className="text-[10px] text-zinc-400 font-mono mt-0.5">
                              Ngày thi đấu: {city.date}
                            </div>
                          </div>
                          <span className="text-[10px] text-zinc-400 hover:text-zinc-200 font-mono shrink-0 ml-2">
                            Xem lại →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="px-3 pt-1.5 pb-1 border-t border-zinc-800/80 text-[10px] text-zinc-400 font-mono leading-tight">
                    * Đã tắt khỏi thanh menu chính để ưu tiên các giải đang mở đăng ký.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Banner thông báo nhã nhặn khi đang xem giải đã kết thúc */}
      {currentCityData?.isCompleted && (
        <div className="bg-zinc-900/95 border-b border-zinc-800 px-4 lg:px-8 py-2 text-xs text-zinc-300 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[10px] font-bold uppercase">
              Lưu trữ
            </span>
            <span>
              Giải chạy <strong>VnExpress Marathon {currentCityData.name} 2026</strong> đã diễn ra ngày {currentCityData.date}. Cổng đăng ký vé đã đóng, bạn đang xem dữ liệu lưu trữ (kết quả và thư viện ảnh).
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigateSection('results')}
              className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-mono rounded cursor-pointer"
            >
              Xem kết quả →
            </button>
            <button
              onClick={() => setActiveCity('nhatrang')}
              className="px-2 py-1 bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-[11px] font-mono rounded cursor-pointer"
            >
              Về giải đang mở (Nha Trang)
            </button>
          </div>
        </div>
      )}

      {/* Secondary Quick Jump Navigation Bar */}
      <div className="bg-white border-b border-zinc-300">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between text-xs gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto scrollbar-none py-0.5">
            {eventPhase === 'pre-race' ? (
              <>
                <button
                  onClick={() => onNavigateSection('pricing')}
                  className="font-bold text-zinc-900 hover:text-black transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 border-b-2 border-zinc-900 pb-0.5"
                >
                  <span>Bảng giá vé</span>
                  <span className="text-[9px] bg-zinc-900 text-white px-1 py-0.2 rounded font-mono">HOT</span>
                </button>
                <button
                  onClick={() => onNavigateSection('map')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Bản đồ đường chạy
                </button>
                <button
                  onClick={() => onNavigateSection('race-info')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Lịch trình Expo & Thể lệ
                </button>
                <button
                  onClick={() => onNavigateSection('news')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Tin tức & Hướng dẫn
                </button>
                <button
                  onClick={() => onNavigateSection('results')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Kết quả 2025
                </button>
                <button
                  onClick={() => onNavigateSection('leaderboard')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Kỷ lục Podium 2025
                </button>
                <button
                  onClick={() => onNavigateSection('sponsors')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Đối tác
                </button>
              </>
            ) : eventPhase === 'prep-race' ? (
              <>
                <button
                  onClick={() => onNavigateSection('prep-checkin')}
                  className="font-bold text-zinc-900 hover:text-black transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 border-b-2 border-zinc-900 pb-0.5"
                >
                  <span>{racekitStatus === 'distributing' ? 'Check-in nhận Racekit' : 'Tra cứu số BIB & Expo'}</span>
                  <span className="text-[9px] bg-zinc-900 text-white px-1 py-0.2 rounded font-mono">
                    {racekitStatus === 'distributing' ? 'ĐANG MỞ' : 'EXPO'}
                  </span>
                </button>
                <button
                  onClick={() => onNavigateSection('race-info')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Lịch trình Expo & Giờ chạy
                </button>
                <button
                  onClick={() => onNavigateSection('map')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Sơ đồ đường chạy & Trạm nước
                </button>
                <button
                  onClick={() => onNavigateSection('news')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Thông báo khẩn BTC
                </button>
                <button
                  onClick={() => onNavigateSection('results')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Kết quả 2025 (Tham khảo)
                </button>
                <button
                  onClick={() => onNavigateSection('sponsors')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Đối tác & Tài trợ
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigateSection('results')}
                  className="font-bold text-zinc-900 hover:text-black transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 border-b-2 border-zinc-900 pb-0.5"
                >
                  <span>Tra cứu kết quả BIB 2026</span>
                  <span className="text-[9px] bg-zinc-900 text-white px-1 py-0.2 rounded font-mono">CHÍNH THỨC</span>
                </button>
                <button
                  onClick={() => onNavigateSection('leaderboard')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Bảng xếp hạng Podium
                </button>
                <button
                  onClick={() => onNavigateSection('photos')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Thư viện Album ảnh 2026
                </button>
                <button
                  onClick={() => onNavigateSection('news')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Tin tức & Phóng sự
                </button>
                <button
                  onClick={() => onNavigateSection('map')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Sơ đồ đường đua
                </button>
                <button
                  onClick={() => onNavigateSection('sponsors')}
                  className="font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  Nhà tài trợ
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {eventPhase === 'pre-race' ? (
              <button
                onClick={() => (onOpenRegister ? onOpenRegister() : onNavigateSection('pricing'))}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded text-xs font-mono font-bold transition-colors cursor-pointer"
              >
                <span>ĐĂNG KÝ VÉ</span>
              </button>
            ) : eventPhase === 'prep-race' ? (
              <button
                onClick={() => onNavigateSection('prep-checkin')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded text-xs font-mono font-bold transition-colors cursor-pointer shadow-xs"
              >
                <span>NHẬN RACEKIT</span>
              </button>
            ) : (
              <button
                onClick={() => onNavigateSection('results')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded text-xs font-mono font-bold transition-colors cursor-pointer"
              >
                <span>TRA CỨU BIB</span>
              </button>
            )}
            <button
              onClick={() => onNavigateSection('sponsors')}
              className="hidden md:flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-black border border-zinc-300 px-2.5 py-1 rounded bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <span>Tài trợ</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-900 text-white px-4 py-4 border-b border-zinc-800 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => { onNavigateSection('map'); setMobileMenuOpen(false); }}
              className="text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              Đường chạy
            </button>
            <button
              onClick={() => { onNavigateSection('news'); setMobileMenuOpen(false); }}
              className="text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              Tin tức
            </button>
            <button
              onClick={() => { onNavigateSection('race-info'); setMobileMenuOpen(false); }}
              className="text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              Thông tin cuộc đua
            </button>
            <button
              onClick={() => { onNavigateSection('photos'); setMobileMenuOpen(false); }}
              className="text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              Thư viện ảnh
            </button>
            <button
              onClick={() => { onNavigateSection('leaderboard'); setMobileMenuOpen(false); }}
              className="text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              Bảng xếp hạng
            </button>
            <button
              onClick={() => { onNavigateSection('pricing'); setMobileMenuOpen(false); }}
              className="text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              Bảng giá vé
            </button>
          </div>

          {/* Danh mục chặng đã kết thúc trên Mobile (Thiết kế chìm, không nổi bật) */}
          {completedCities.length > 0 && (
            <div className="pt-2 border-t border-zinc-800">
              <button
                onClick={() => setMobileCompletedOpen(!mobileCompletedOpen)}
                className="w-full flex items-center justify-between text-xs text-zinc-500 hover:text-zinc-300 py-1 font-mono cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  <Archive className="w-3.5 h-3.5" />
                  <span>Giải đã kết thúc ({completedCities.length})</span>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileCompletedOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileCompletedOpen && (
                <div className="grid grid-cols-1 gap-1.5 mt-2 pl-2 border-l border-zinc-800 text-xs">
                  {completedCities.map((city) => (
                    <button
                      key={city.id}
                      onClick={() => {
                        setActiveCity(city.id);
                        setMobileMenuOpen(false);
                      }}
                      className="text-left py-1 text-zinc-400 hover:text-white flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span>{city.name}</span>
                        <span className="text-[9px] text-zinc-500 font-mono">({city.date})</span>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono">Xem lại →</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Phone className="w-3 h-3" />
              <span>0966559155</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onOpenCart();
                  setMobileMenuOpen(false);
                }}
                className="relative p-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded cursor-pointer"
                title="Giỏ hàng"
              >
                <ShoppingBag className="w-4 h-4 text-zinc-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[14px] h-3.5 px-0.5 rounded-full bg-red-600 text-white font-mono font-bold text-[9px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {currentUser ? (
                <button
                  onClick={() => {
                    onOpenAuth();
                    setMobileMenuOpen(false);
                  }}
                  className="relative p-0.5 rounded-full cursor-pointer shrink-0"
                  title={`${currentUser.name} - Đã đăng nhập`}
                >
                  <div className="w-8 h-8 rounded-full bg-zinc-800 text-white font-mono font-bold text-xs flex items-center justify-center border border-zinc-600 overflow-hidden shadow-xs">
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs">
                        {currentUser.name.split(' ').slice(-1)[0].charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    onOpenAuth();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-zinc-950 rounded font-mono text-xs font-bold cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Đăng nhập</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
