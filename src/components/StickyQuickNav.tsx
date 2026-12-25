import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ArrowUp, Check, Calendar, ShoppingBag, User, Archive } from 'lucide-react';
import { api } from '../services/api';
import { EventPhase, RacekitStatus, UserProfile, MarathonEventCity } from '../types';

interface StickyQuickNavProps {
  activeCity: string;
  setActiveCity: (cityId: string) => void;
  eventPhase: EventPhase;
  racekitStatus?: RacekitStatus;
  onNavigateSection: (sectionId: string) => void;
  onOpenRegister: () => void;
  cartCount?: number;
  onOpenCart?: () => void;
  currentUser?: UserProfile | null;
  onOpenAuth?: () => void;
}

export const StickyQuickNav: React.FC<StickyQuickNavProps> = ({
  activeCity,
  setActiveCity,
  eventPhase,
  racekitStatus = 'upcoming',
  onNavigateSection,
  onOpenRegister,
  cartCount = 0,
  onOpenCart,
  currentUser,
  onOpenAuth,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('pricing');
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target) &&
          mobileDropdownRef.current && !mobileDropdownRef.current.contains(target)) {
        setShowCityDropdown(false);
      }
    };
    if (showCityDropdown) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showCityDropdown]);

  useEffect(() => {
    const handleScroll = () => {
      // Khi scroll xuống quá 160px: Hiển thị menu cuộn chuyên dụng
      // Khi scroll ngược lên đỉnh (<= 160px): Tự động trả về menu đầy đủ ban đầu
      if (window.scrollY > 160) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setShowCityDropdown(false);
      }

      // Check which section is in viewport with healthy offset
      const sections = ['hero', 'prep-checkin', 'pricing', 'map', 'race-info', 'news', 'results', 'leaderboard', 'photos', 'sponsors'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [cities, setCities] = useState<MarathonEventCity[]>([]);

  useEffect(() => {
    let isMounted = true;
    api.events.getAll().then((res) => {
      if (isMounted && res.success) {
        setCities(res.data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const currentCity = cities.find((c) => c.id === activeCity) || {
    id: activeCity,
    name: activeCity.toUpperCase(),
    date: '2026',
  };

  if (!isVisible) return null;

  // Danh sách các mục sub-menu theo 3 giai đoạn
  const preRaceItems = [
    { id: 'pricing', label: 'Bảng giá vé', badge: 'HOT' },
    { id: 'map', label: 'Đường chạy' },
    { id: 'race-info', label: 'Lịch Expo & Thể lệ' },
    { id: 'news', label: 'Tin tức' },
    { id: 'results', label: 'Kết quả 2025' },
    { id: 'leaderboard', label: 'Podium' },
    { id: 'photos', label: 'Thư viện ảnh' },
    { id: 'sponsors', label: 'Đối tác' },
  ];

  const prepRaceItems = [
    { id: 'prep-checkin', label: 'Tra cứu BIB nhận Kit', badge: 'EXPO' },
    { id: 'race-info', label: 'Lịch Expo & Giờ chạy' },
    { id: 'map', label: 'Đường chạy & Trạm nước' },
    { id: 'news', label: 'Thông báo BTC' },
    { id: 'results', label: 'Kết quả 2025' },
    { id: 'sponsors', label: 'Đối tác' },
  ];

  const postRaceItems = [
    { id: 'results', label: 'Tra cứu BIB', badge: 'LIVE' },
    { id: 'leaderboard', label: 'BXH Podium' },
    { id: 'photos', label: 'Ảnh AI' },
    { id: 'news', label: 'Tin tức & Phóng sự' },
    { id: 'map', label: 'Đường chạy' },
    { id: 'sponsors', label: 'Đối tác' },
  ];

  const currentNavItems = eventPhase === 'pre-race'
    ? preRaceItems
    : eventPhase === 'prep-race'
    ? prepRaceItems
    : postRaceItems;

  return (
    <nav
      id="scroll-sticky-nav"
      aria-label="Menu cuộn chuyên dụng cho giải đấu"
      className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/98 backdrop-blur-md text-white border-b border-zinc-800 shadow-lg transition-all duration-200 animate-in fade-in slide-in-from-top-2"
    >
      {/* ============================================================== */}
      {/* 1. DESKTOP VIEW (MÀN HÌNH >= 1024px: lg, xl, 2xl)            */}
      {/* Hiển thị 1 hàng tinh gọn 56px (h-14) đầy đủ thông tin        */}
      {/* ============================================================== */}
      <div className="hidden lg:flex max-w-[1600px] w-full mx-auto px-4 lg:px-8 items-center justify-between gap-3 h-14 text-xs">
        
        {/* KHU VỰC TRÁI: DUY NHẤT GIẢI CHẠY ĐANG ACTIVE */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-left cursor-pointer group focus:outline-hidden"
            title="Cuộn lên đầu trang (Xem menu đầy đủ)"
          >
            <span className="w-7 h-7 border border-zinc-600 bg-zinc-900 group-hover:border-zinc-300 text-white font-mono font-bold flex items-center justify-center text-[11px] transition-colors shrink-0">
              VM
            </span>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-xs uppercase tracking-tight text-white whitespace-nowrap">
                  VM {currentCity.name} 2026
                </span>
                <span className="text-[9px] bg-zinc-800 text-white border border-zinc-600 font-mono px-1 py-0.2 rounded font-bold uppercase tracking-wider shrink-0">
                  ACTIVE
                </span>
              </div>
              <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1">
                <Calendar className="w-2.5 h-2.5 text-zinc-500" />
                <span>{currentCity.date}</span>
              </span>
            </div>
          </button>

          {/* Nút dropdown đổi giải tinh gọn */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowCityDropdown(!showCityDropdown)}
              className="flex items-center gap-1 px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 rounded text-[11px] text-zinc-300 hover:text-white cursor-pointer transition-colors shrink-0"
              title="Nhấn để đổi sang giải chạy khác trong năm 2026"
            >
              <span>Đổi giải</span>
              <ChevronDown className={`w-3 h-3 text-zinc-400 transition-transform ${showCityDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showCityDropdown && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-zinc-900 border border-zinc-700 rounded-md shadow-2xl py-1.5 z-50 max-h-80 overflow-y-auto">
                <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-zinc-400 border-b border-zinc-800 flex items-center justify-between">
                  <span>Hệ thống giải VM 2026</span>
                  <span className="text-[9px] text-zinc-500">{cities.length} Chặng</span>
                </div>

                {/* Nhóm 1: Các giải đang mở & sắp diễn ra */}
                <div className="px-3 py-1 text-[9px] font-mono uppercase text-zinc-500 bg-zinc-950/40 font-bold">
                  Đang mở & Sắp diễn ra
                </div>
                {cities.filter(c => !c.isCompleted).map((city) => {
                  const isCur = city.id === activeCity;
                  return (
                    <button
                      key={city.id}
                      onClick={() => {
                        setActiveCity(city.id);
                        setShowCityDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        isCur
                          ? 'bg-zinc-800 text-white font-bold border-l-2 border-white'
                          : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold">{city.name}</span>
                        <span className="text-[10px] font-mono text-zinc-400">{city.date}</span>
                      </div>
                      {isCur && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                    </button>
                  );
                })}

                {/* Nhóm 2: Các giải đã kết thúc (Hiển thị mờ, kín đáo, không nổi bật) */}
                <div className="px-3 py-1.5 mt-1 border-t border-zinc-800 text-[9px] font-mono uppercase text-zinc-500 bg-zinc-950/60 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Archive className="w-3 h-3 text-zinc-500" />
                    <span>Giải đã kết thúc (Lưu trữ)</span>
                  </span>
                  <span>{cities.filter(c => c.isCompleted).length}</span>
                </div>
                {cities.filter(c => c.isCompleted).map((city) => {
                  const isCur = city.id === activeCity;
                  return (
                    <button
                      key={city.id}
                      onClick={() => {
                        setActiveCity(city.id);
                        setShowCityDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        isCur
                          ? 'bg-zinc-800/80 text-zinc-200 font-semibold border-l-2 border-zinc-500'
                          : 'text-zinc-500 hover:bg-zinc-800/40 hover:text-zinc-300'
                      }`}
                    >
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-medium text-zinc-400">{city.name}</span>
                          <span className="text-[8px] px-1 py-0.2 rounded bg-zinc-800 text-zinc-500 font-mono">
                            ĐÃ KẾT THÚC
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-zinc-600">{city.date}</span>
                      </div>
                      {isCur && <Check className="w-3 h-3 text-zinc-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* KHU VỰC GIỮA: SUB-MENU CỦA GIẢI ĐANG CHẠY (Không bao giờ bị cắt text nhờ shrink-0 và overflow cuộn mượt) */}
        <div className="flex-1 flex items-center justify-center overflow-x-auto scrollbar-none px-2 py-1 min-w-0">
          <div className="flex items-center gap-1 sm:gap-1.5 text-xs font-medium text-zinc-300">
            {currentNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigateSection(item.id)}
                  className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ${
                    isActive
                      ? 'bg-white text-zinc-950 font-bold shadow-xs'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1 py-0.2 rounded font-mono font-bold shrink-0 bg-zinc-800 text-white border border-zinc-600">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* KHU VỰC PHẢI: HÀNH ĐỘNG & CUỘN LÊN ĐẦU TRANG */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenCart && (
            <button
              onClick={onOpenCart}
              className="relative p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded border border-zinc-700 transition-colors cursor-pointer shrink-0"
              title="Xem giỏ hàng"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-600 text-white font-mono font-bold text-[9px] flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* User Profile Avatar with Green Dot */}
          {onOpenAuth && (
            currentUser ? (
              <button
                onClick={onOpenAuth}
                className="relative group p-0.5 rounded-full hover:ring-2 hover:ring-zinc-400 transition-all cursor-pointer shrink-0"
                title={`${currentUser.name} - Đã đăng nhập`}
              >
                <div className="w-7 h-7 rounded-full bg-zinc-800 text-white font-mono font-bold text-xs flex items-center justify-center border border-zinc-600 overflow-hidden">
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px]">
                      {currentUser.name.split(' ').slice(-1)[0].charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-zinc-950" />
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white px-2 py-1 rounded text-xs cursor-pointer font-mono shrink-0"
                title="Đăng nhập"
              >
                <User className="w-3 h-3" />
                <span>Đăng nhập</span>
              </button>
            )
          )}

          {eventPhase === 'pre-race' ? (
            <button
              onClick={onOpenRegister}
              className="px-3.5 py-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0"
            >
              Đăng ký vé
            </button>
          ) : eventPhase === 'prep-race' ? (
            <button
              onClick={() => onNavigateSection('prep-checkin')}
              className="px-3.5 py-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0"
            >
              {racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB'}
            </button>
          ) : (
            <button
              onClick={() => onNavigateSection('results')}
              className="px-3.5 py-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0"
            >
              Tra cứu BIB
            </button>
          )}

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded border border-zinc-700 transition-colors cursor-pointer shrink-0"
            title="Lên đầu trang (Hiện lại toàn bộ menu gốc)"
            aria-label="Lên đầu trang"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* ============================================================== */}
      {/* 2. MOBILE & TABLET VIEW (MÀN HÌNH < 1024px)                     */}
      {/* Phân 2 tầng độc lập:                                           */}
      {/* - Tầng 1: Giải active + Đổi giải + Nút CTA & Lên đầu trang     */}
      {/* - Tầng 2: Trọn vẹn 100% bề ngang cho Sub-menu vuốt mượt mà      */}
      {/* => Tuyệt đối KHÔNG BAO GIỜ bị cắt chữ, đè chữ hay tràn viền    */}
      {/* ============================================================== */}
      <div className="flex lg:hidden flex-col w-full">
        
        {/* Tầng 1: Header thu nhỏ */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800/80 gap-2">
          
          {/* Trái: Tên giải active */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-6 h-6 border border-zinc-600 bg-zinc-900 text-white font-mono font-bold flex items-center justify-center text-[10px] shrink-0"
            >
              VM
            </button>
            <span className="font-mono font-bold text-xs uppercase tracking-tight text-white truncate">
              {currentCity.name} 2026
            </span>

            {/* Dropdown đổi giải trên mobile */}
            <div className="relative shrink-0" ref={mobileDropdownRef}>
              <button
                onClick={() => setShowCityDropdown(!showCityDropdown)}
                className="flex items-center gap-0.5 px-1.5 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded text-[10px] text-zinc-300 cursor-pointer"
              >
                <span>Đổi giải</span>
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>

              {showCityDropdown && (
                <div className="absolute left-0 top-full mt-1.5 w-60 bg-zinc-900 border border-zinc-700 rounded-md shadow-2xl py-1 z-50 max-h-72 overflow-y-auto">
                  <div className="px-3 py-1 text-[9px] font-mono uppercase text-zinc-400 border-b border-zinc-800">
                    Chọn giải chạy 2026
                  </div>
                  {cities.map((city) => {
                    const isCur = city.id === activeCity;
                    return (
                      <button
                        key={city.id}
                        onClick={() => {
                          setActiveCity(city.id);
                          setShowCityDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center justify-between text-xs cursor-pointer ${
                          isCur ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-300 hover:bg-zinc-800/60'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-xs">{city.name}</div>
                          <div className="text-[10px] text-zinc-400 font-mono">{city.date}</div>
                        </div>
                        {isCur && <Check className="w-3 h-3 text-white shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Phải: CTA & Lên đầu trang */}
          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenCart && (
              <button
                onClick={onOpenCart}
                className="relative p-1 bg-zinc-900 text-zinc-300 hover:text-white rounded border border-zinc-700 cursor-pointer"
                title="Xem giỏ hàng"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-600 text-white font-mono font-bold text-[8px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {eventPhase === 'pre-race' ? (
              <button
                onClick={onOpenRegister}
                className="px-2.5 py-1 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-[11px] uppercase tracking-wider rounded cursor-pointer whitespace-nowrap"
              >
                Đăng ký vé
              </button>
            ) : eventPhase === 'prep-race' ? (
              <button
                onClick={() => onNavigateSection('prep-checkin')}
                className="px-2.5 py-1 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-[11px] uppercase tracking-wider rounded cursor-pointer whitespace-nowrap"
              >
                {racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB'}
              </button>
            ) : (
              <button
                onClick={() => onNavigateSection('results')}
                className="px-2.5 py-1 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-[11px] uppercase tracking-wider rounded cursor-pointer whitespace-nowrap"
              >
                Tra cứu BIB
              </button>
            )}

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-1 bg-zinc-900 text-zinc-400 hover:text-white rounded border border-zinc-700 cursor-pointer"
              title="Lên đầu trang"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Tầng 2: Dải menu con trải rộng 100% bề ngang, vuốt ngang mượt mà, chữ không bao giờ bị cắt */}
        <div className="w-full overflow-x-auto scrollbar-none px-3 py-1.5 touch-pan-x flex items-center gap-1.5">
          {currentNavItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigateSection(item.id)}
                className={`px-2.5 py-1 rounded text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ${
                  isActive
                    ? 'bg-white text-zinc-950 font-bold shadow-xs'
                    : 'bg-zinc-900/90 text-zinc-300 hover:text-white border border-zinc-800'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[8px] px-1 py-0.2 rounded font-mono font-bold shrink-0 bg-zinc-800 text-white border border-zinc-600">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>
    </nav>
  );
};
