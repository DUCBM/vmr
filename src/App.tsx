import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StickyQuickNav } from './components/StickyQuickNav';
import { HeroSection } from './components/HeroSection';
import { ResultSearch } from './components/ResultSearch';
import { PhotoGallery } from './components/PhotoGallery';
import { Leaderboard } from './components/Leaderboard';
import { RouteMap } from './components/RouteMap';
import { TicketPricing } from './components/TicketPricing';
import { NewsSection } from './components/NewsSection';
import { RaceInfo } from './components/RaceInfo';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { ResultModal } from './components/ResultModal';
import { PhotoDetailModal } from './components/PhotoDetailModal';
import { ArticleModal } from './components/ArticleModal';
import { PrepCheckinSection } from './components/PrepCheckinSection';
import { AuthModal } from './components/AuthModal';
import { CartPage } from './components/CartPage';
import { BibRegistrationPage } from './components/BibRegistrationPage';
import { RunnerRank, NewsItem, EventPhase, RacekitStatus, UserProfile, CartItem, AddonItem, RegisteredBibItem, UnpaidBibItem } from './types';
import { Sparkles, Calendar, Trophy, Ticket, CheckCircle2, ShieldCheck, Award, ShoppingBag, Check } from 'lucide-react';
import { SponsorSidebar } from './components/SponsorSidebar';
import { SponsorLogo } from './components/SponsorLogo';
import { api } from './services/api';

export default function App() {
  const [activeCity, setActiveCity] = useState('nhatrang');
  const [wireframeGrid, setWireframeGrid] = useState(false);
  const [eventPhase, setEventPhase] = useState<EventPhase>('prep-race');
  const [racekitStatus, setRacekitStatus] = useState<RacekitStatus>('upcoming');

  // Navigation View: 'home' for race homepage, 'cart' for dedicated Cart & BIB Management page, 'register' for dedicated BIB Registration Page (/:racename/register)
  const [currentView, setCurrentView] = useState<'home' | 'cart' | 'register'>('home');
  const [registerRaceSlug, setRegisterRaceSlug] = useState<string>('nhatrang');

  // Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Sync with browser URL (support e.g. /:racename/register or /register or /cart)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const registerMatch = path.match(/^\/([^/]+)\/register\/?$/);
      if (registerMatch) {
        const slug = registerMatch[1];
        setRegisterRaceSlug(slug);
        setActiveCity(slug);
        setCurrentView('register');
      } else if (path === '/register' || path === '/register/') {
        setRegisterRaceSlug(activeCity || 'nhatrang');
        setCurrentView('register');
      } else if (path === '/cart' || path === '/cart/') {
        setCurrentView('cart');
      } else {
        const cityMatch = path.match(/^\/([^/]+)\/?$/);
        if (cityMatch && cityMatch[1] && cityMatch[1] !== 'home' && cityMatch[1] !== 'index.html') {
          setActiveCity(cityMatch[1]);
        }
        setCurrentView('home');
      }
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Initialize data from API service layer
  useEffect(() => {
    let isMounted = true;
    api.auth.getCurrentUser().then((res) => {
      if (isMounted && res.success && res.data) {
        setCurrentUser(res.data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // 1. BIB ĐÃ ĐĂNG KÝ (ĐÃ THANH TOÁN / HỢP LỆ)
  const [registeredBibs, setRegisteredBibs] = useState<RegisteredBibItem[]>(() => {
    try {
      const saved = localStorage.getItem('vm_registered_bibs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'reg_bib_42089',
        bibNumber: '42089',
        runnerName: 'Nguyễn Hoàng Long',
        distance: '42KM',
        raceName: 'VnExpress Marathon Nha Trang 2026',
        raceDate: '12/12/2026',
        shirtSize: 'L (Singlet)',
        registrationDate: '15/08/2026',
        qrCode: 'VMNT-2026-BIB-42089-HL',
        pricePaid: 990000,
        status: 'confirmed',
      },
    ];
  });

  // 2. BIB CHƯA THANH TOÁN (ĐANG GIỮ CHỖ / CHỜ THANH TOÁN)
  const [unpaidBibs, setUnpaidBibs] = useState<UnpaidBibItem[]>(() => {
    try {
      const saved = localStorage.getItem('vm_unpaid_bibs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'unpaid_bib_21km',
        runnerName: 'Nguyễn Hoàng Long',
        distance: '21KM',
        category: 'individual',
        shirtSize: 'M',
        price: 890000,
        registrationTime: '23/09/2026 14:15',
        expiresAt: '28:45',
        selected: true,
      },
    ];
  });

  // 3. CÁC MẶT HÀNG KHÁC MUA ĐÃ CHO VÀO GIỎ (PHỤ KIỆN & DỊCH VỤ)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('vm_cart_items');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [cartToast, setCartToast] = useState<string | null>(null);

  // Sync state helpers using functional updates to prevent stale closure overwrites
  const updateCartItems = (updater: CartItem[] | ((prev: CartItem[]) => CartItem[])) => {
    setCartItems((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem('vm_cart_items', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateUnpaidBibs = (updater: UnpaidBibItem[] | ((prev: UnpaidBibItem[]) => UnpaidBibItem[])) => {
    setUnpaidBibs((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem('vm_unpaid_bibs', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('vm_current_user', JSON.stringify(user));
    } catch {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('vm_current_user');
    } catch {}
  };

  // Add Item handler: separates race tickets into unpaidBibs, accessories into cartItems
  const handleAddToCart = (item: CartItem) => {
    if (item.type === 'ticket') {
      const newBib: UnpaidBibItem = {
        id: item.id || `unpaid_bib_${Date.now()}`,
        runnerName: item.runnerName || (currentUser ? currentUser.name : 'Nguyễn Hoàng Long'),
        bibName: item.bibName || '',
        distance: item.distance || '42KM',
        category: item.category || 'individual',
        shirtSize: item.shirtSize || 'L',
        price: item.price,
        totalAmount: item.price,
        registrationTime: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        expiresAt: '29:59',
        selected: true,
      };
      updateUnpaidBibs((prev) => [newBib, ...prev.filter((b) => b.id !== newBib.id)]);
      setCartToast(`Đã thêm BIB ${newBib.distance} vào danh sách chưa thanh toán!`);
    } else {
      updateCartItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === item.id);
        if (existingIndex > -1) {
          return prev.map((it, idx) =>
            idx === existingIndex ? { ...it, quantity: it.quantity + 1 } : it
          );
        }
        return [...prev, item];
      });
      setCartToast(`Đã thêm "${item.title}" vào giỏ phụ kiện!`);
    }
    setTimeout(() => setCartToast(null), 2500);
  };

  const handleAddAddonToCart = (addon: AddonItem) => {
    const newItem: CartItem = {
      id: addon.id,
      type: 'addon',
      title: addon.title,
      subtitle: addon.description,
      price: addon.price,
      quantity: 1,
    };
    handleAddToCart(newItem);
  };

  const handleRemoveUnpaidBib = (id: string) => {
    updateUnpaidBibs((prev) => prev.filter((b) => b.id !== id));
    api.registrations.deleteUnpaidBib(id);
    setCartToast('Đã hủy giữ chỗ BIB.');
    setTimeout(() => setCartToast(null), 2000);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    updateCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    updateCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Payment successful from CartPage: moves unpaidBibs to registeredBibs
  const handleCheckoutSuccess = (paidBibs: UnpaidBibItem[], _paidItems: CartItem[]) => {
    const newRegs: RegisteredBibItem[] = paidBibs.map((b) => {
      const defaultPrefix = b.distance === '5KM' ? '5' : (b.distance === '10KM' || b.distance === '6KM') ? '6' : b.distance === '21KM' ? '8' : '9';
      return {
        id: `reg_${b.id}_${Date.now()}`,
        bibNumber: b.selectedVipBib || `${defaultPrefix}${Math.floor(1000 + Math.random() * 9000)}`,
        runnerName: b.runnerName,
        distance: b.distance,
        raceName: 'VnExpress Marathon Nha Trang 2026',
        raceDate: '23/08/2026',
        shirtSize: `${b.shirtSize}${b.shirtType === 'singlet' ? ' (Singlet)' : ''}`,
        registrationDate: new Date().toLocaleDateString('vi-VN'),
        qrCode: `VMNT-2026-BIB-${Math.floor(10000 + Math.random() * 90000)}`,
        pricePaid: b.totalAmount || b.price,
        status: 'confirmed',
      };
    });

    setRegisteredBibs((prev) => {
      const updatedRegs = [...newRegs, ...prev];
      try {
        localStorage.setItem('vm_registered_bibs', JSON.stringify(updatedRegs));
      } catch {}
      return updatedRegs;
    });

    updateUnpaidBibs([]);
    updateCartItems([]);
    setCartToast('Xác thực thanh toán thành công! BIB đã kích hoạt.');
    setTimeout(() => setCartToast(null), 3000);
  };

  // Total cart badge count: Unpaid BIBs + items in cart
  const cartCount = unpaidBibs.length + cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Modals state
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [registerCategory, setRegisterCategory] = useState('individual');
  const [registerDistance, setRegisterDistance] = useState('42KM');

  const [selectedRunnerResult, setSelectedRunnerResult] = useState<RunnerRank | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<any | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const handleOpenRegisterPage = (category = 'individual', distance = '42KM', raceSlug?: string) => {
    const targetSlug = raceSlug || activeCity || 'nhatrang';
    setRegisterRaceSlug(targetSlug);
    setActiveCity(targetSlug);
    setRegisterCategory(category);
    setRegisterDistance(distance);
    setCurrentView('register');
    window.history.pushState({}, '', `/${targetSlug}/register`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRegister = (category = 'individual', distance = '42KM') => {
    handleOpenRegisterPage(category, distance);
  };

  const handleOpenRegisterModal = (category = 'individual', distance = '42KM') => {
    setRegisterCategory(category);
    setRegisterDistance(distance);
    setIsRegisterOpen(true);
  };

  const handleNavigateHome = () => {
    setCurrentView('home');
    window.history.pushState({}, '', `/${activeCity}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCartView = () => {
    setCurrentView('cart');
    window.history.pushState({}, '', '/cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      window.history.pushState({}, '', `/${activeCity}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const headerOffset = 92;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth'
          });
        }
      }, 80);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      // Menu cuộn chuyên dụng cao 56px.
      // Offset 92px đảm bảo tiêu đề và nhãn section có 36px khoảng hở thông thoáng, tuyệt đối không bị che khuất
      const headerOffset = 92;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
    }
  };

  return (
    <div
      className={`min-h-screen bg-zinc-100 text-zinc-900 font-sans antialiased selection:bg-zinc-900 selection:text-white ${
        wireframeGrid ? 'wireframe-grid-overlay' : ''
      }`}
    >
      {/* Background blueprint grid style if enabled */}
      {wireframeGrid && (
        <style>{`
          .wireframe-grid-overlay {
            background-size: 20px 20px;
            background-image:
              linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
          }
        `}</style>
      )}

      {/* Cart Toast Notification */}
      {cartToast && (
        <div className="fixed top-5 right-5 z-50 bg-zinc-950 text-white border-2 border-zinc-700 rounded px-4 py-2.5 shadow-2xl flex items-center gap-2.5 font-mono text-xs animate-in fade-in slide-in-from-top-2">
          <div className="w-5 h-5 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold">
            ✓
          </div>
          <span className="font-bold">{cartToast}</span>
        </div>
      )}

      {/* Menu cuộn chuyên dụng (Chỉ xuất hiện khi scroll xuống - Chỉ hiện giải active và menu con) */}
      <StickyQuickNav
        activeCity={activeCity}
        setActiveCity={(city) => {
          setActiveCity(city);
          handleNavigateHome();
        }}
        eventPhase={eventPhase}
        racekitStatus={racekitStatus}
        onNavigateSection={handleNavigateSection}
        onOpenRegister={() => handleOpenRegisterPage('individual', '42KM')}
        cartCount={cartCount}
        onOpenCart={handleOpenCartView}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main App Container - Generous max-width accommodating dedicated partner sidebar seamlessly */}
      <div className="max-w-[1600px] mx-auto bg-white shadow-xs border-x border-zinc-300 min-h-screen flex flex-col">
        
        {/* Header & City Selector Bar */}
        <Header
          activeCity={activeCity}
          setActiveCity={(city) => {
            setActiveCity(city);
            handleNavigateHome();
          }}
          onNavigateSection={handleNavigateSection}
          wireframeGrid={wireframeGrid}
          setWireframeGrid={setWireframeGrid}
          eventPhase={eventPhase}
          setEventPhase={setEventPhase}
          racekitStatus={racekitStatus}
          setRacekitStatus={setRacekitStatus}
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthOpen(true)}
          cartCount={cartCount}
          onOpenCart={handleOpenCartView}
          onOpenRegister={() => handleOpenRegisterPage('individual', '42KM')}
        />

        {/* Dynamic View: Dedicated Cart & BIB Management Page OR BIB Registration Page (/:racename/register) OR Main Race Home */}
        {currentView === 'cart' ? (
          <CartPage
            onBackToHome={handleNavigateHome}
            registeredBibs={registeredBibs}
            unpaidBibs={unpaidBibs}
            cartItems={cartItems}
            onRemoveUnpaidBib={handleRemoveUnpaidBib}
            onRemoveCartItem={handleRemoveCartItem}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onAddAddon={handleAddAddonToCart}
            onCheckoutSuccess={handleCheckoutSuccess}
            onOpenRegister={() => handleOpenRegisterPage('individual', '42KM')}
          />
        ) : currentView === 'register' ? (
          <BibRegistrationPage
            raceSlug={registerRaceSlug}
            onBackToHome={handleNavigateHome}
            onOpenCart={handleOpenCartView}
            onAddToCart={handleAddToCart}
            onRegistrationSuccess={(newBib) => {
              updateUnpaidBibs((prev) => [newBib, ...prev.filter((b) => b.id !== newBib.id)]);
              setCartToast(`Đã lưu gói BIB ${newBib.distance} (${newBib.runnerName}) vào giỏ!`);
              setTimeout(() => setCartToast(null), 3000);
            }}
            onSwitchRace={(newSlug) => {
              setRegisterRaceSlug(newSlug);
              setActiveCity(newSlug);
              window.history.pushState({}, '', `/${newSlug}/register`);
            }}
          />
        ) : (
          /* Content Body with Dedicated Partner Sidebar Column */
          <div className="flex-1 flex flex-row items-stretch w-full">
            <main className="flex-1 min-w-0">
            {/* Hero Section: Left Metadata + Right Slideshow */}
            <HeroSection
              onOpenRegister={handleOpenRegister}
              eventPhase={eventPhase}
              racekitStatus={racekitStatus}
              onNavigateSection={handleNavigateSection}
            />

          {/* DYNAMIC ADAPTIVE SECTION RENDERING BASED ON EVENT LIFECYCLE (3 PHASES) */}
          {eventPhase === 'pre-race' ? (
            /* 1. PRE-RACE MODE: Mở cổng bán vé, bảng giá, sơ đồ đường chạy, thể lệ */
            <>
              {/* Bảng giá vé & Đăng ký */}
              <TicketPricing
                onOpenRegister={handleOpenRegister}
                onAddToCart={handleAddToCart}
              />

              {/* Bản đồ đường chạy & Trạm tiếp nước */}
              <RouteMap />

              {/* Lịch trình nhận Racekit & Thể lệ */}
              <RaceInfo />

              {/* Tin tức giải chạy & Cẩm nang */}
              <NewsSection onSelectArticle={setSelectedArticle} />

              {/* Tra cứu kết quả mùa trước tham khảo (Lưu trữ 2025) */}
              <ResultSearch onSelectRunnerResult={setSelectedRunnerResult} isArchiveMode={true} />

              {/* Bảng xếp hạng kỷ lục mùa trước */}
              <Leaderboard onSelectRunner={setSelectedRunnerResult} isArchiveMode={true} />
            </>
          ) : eventPhase === 'prep-race' ? (
            /* 2. PREP-RACE (CHUẨN BỊ TỔ CHỨC): ĐÃ ĐÓNG CỔNG VÉ - ƯU TIÊN TRA CỨU BIB, EXPO & LỊCH TRÌNH */
            <>
              {/* Khu vực Tra cứu BIB & Check-in Nhận Racekit (QR Code, Bàn phát, Thư ủy quyền) */}
              <PrepCheckinSection
                onNavigateSection={handleNavigateSection}
                racekitStatus={racekitStatus}
              />

              {/* Bản đồ đường chạy & Vị trí các trạm y tế, nước, nhà vệ sinh */}
              <RouteMap />

              {/* Lịch trình chi tiết ngày phát Expo & Giờ xuất phát các cự ly */}
              <RaceInfo />

              {/* Thông báo chính thức của Ban tổ chức trước giờ xuất phát */}
              <NewsSection onSelectArticle={setSelectedArticle} />

              {/* Dữ liệu lưu trữ mùa trước tham khảo */}
              <ResultSearch onSelectRunnerResult={setSelectedRunnerResult} isArchiveMode={true} />

              {/* Bảng xếp hạng kỷ lục mùa trước */}
              <Leaderboard onSelectRunner={setSelectedRunnerResult} isArchiveMode={true} />
            </>
          ) : (
            /* 3. POST-RACE MODE: Tra cứu kết quả trực tiếp 2026, Podium vinh danh, Thư viện ảnh AI */
            <>
              {/* Tra cứu kết quả 2026 & Chứng nhận E-Certificate */}
              <ResultSearch onSelectRunnerResult={setSelectedRunnerResult} isArchiveMode={false} />

              {/* Bảng xếp hạng Podium 2026 vinh danh */}
              <Leaderboard onSelectRunner={setSelectedRunnerResult} isArchiveMode={false} />

              {/* Thư viện Album / Folder ảnh giải 2026 */}
              <PhotoGallery onSelectPhoto={setSelectedPhoto} />

              {/* Tin tức & Phóng sự sau giải */}
              <NewsSection onSelectArticle={setSelectedArticle} />

              {/* Sơ đồ đường chạy */}
              <RouteMap />

              {/* Thông tin giải & Thể lệ */}
              <RaceInfo />
            </>
          )}

          {/* Section: Đối tác & Nhà tài trợ - 100% Khung ảnh Logo Chuẩn Tỷ lệ (Không hiển thị text thô) */}
          <section id="sponsors" className="w-full bg-zinc-50 border-b border-zinc-300 py-10 px-4 lg:px-8 scroll-mt-24">
            <div className="max-w-7xl mx-auto space-y-8">
              
              {/* Header section with credential tag */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                <div>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase tracking-wider mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-zinc-700" />
                    <span>HỆ THỐNG ĐỒNG HÀNH & TÀI TRỢ CHÍNH THỨC</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
                    ĐƠN VỊ TỔ CHỨC & ĐỐI TÁC CHIẾN LƯỢC
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-zinc-600 bg-white border border-zinc-300 px-2.5 py-1 rounded">
                    MÙA GIẢI 2026 // CHUẨN AIMS
                  </span>
                </div>
              </div>

              {/* TIER 1: ĐƠN VỊ TỔ CHỨC (HOST & FOUNDER) - HỘP LOGO ƯU TIÊN HÀNG ĐẦU */}
              <div className="bg-white border-2 border-zinc-800 rounded-lg p-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-zinc-900 rounded-full inline-block"></span>
                    <h3 className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-zinc-900">
                      ĐƠN VỊ TỔ CHỨC & ĐIỀU HÀNH GIẢI ĐẤU
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    Official Host & Co-Founders
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-zinc-300 hover:border-zinc-900 bg-zinc-50/50 p-4 rounded transition-colors flex flex-col sm:flex-row items-center justify-between gap-3">
                    <SponsorLogo id="vnexpress" name="Báo điện tử VnExpress" size="lg" className="w-full sm:w-56 bg-white shadow-2xs" />
                    <div className="text-center sm:text-right font-mono text-[11px] text-zinc-600">
                      <div className="font-bold text-zinc-900">Báo điện tử VnExpress</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">Cơ quan ngôn luận Bộ KH&CN • Đơn vị sáng lập</div>
                    </div>
                  </div>

                  <div className="border border-zinc-300 hover:border-zinc-900 bg-zinc-50/50 p-4 rounded transition-colors flex flex-col sm:flex-row items-center justify-between gap-3">
                    <SponsorLogo id="fpt" name="Công ty Cổ phần Dịch vụ Trực tuyến FPT" size="lg" className="w-full sm:w-56 bg-white shadow-2xs" />
                    <div className="text-center sm:text-right font-mono text-[11px] text-zinc-600">
                      <div className="font-bold text-zinc-900">FPT Online</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">Tập đoàn FPT • Đơn vị đồng tổ chức & vận hành công nghệ</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TIER 2: TÀI TRỢ VÀNG (GOLD SPONSORS) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-zinc-700" />
                    <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800">
                      NHÀ TÀI TRỢ VÀNG // GOLD SPONSORS
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">2 Đối tác độc quyền</span>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                  <SponsorLogo id="vietnam-airlines" name="Vietnam Airlines" size="lg" className="bg-white" />
                  <SponsorLogo id="lazada" name="Lazada" size="lg" className="bg-white" />
                </div>
              </div>

              {/* TIER 3: TÀI TRỢ BẠC & ĐỒNG (SILVER & BRONZE) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-1.5">
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800">
                    NHÀ TÀI TRỢ ĐỒNG HÀNH // SILVER & BRONZE SPONSORS
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500">8 Thương hiệu</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <SponsorLogo id="2balm" name="2BALM" size="md" className="bg-white" />
                  <SponsorLogo id="irace" name="iRace.vn" size="md" className="bg-white" />
                  <SponsorLogo id="sendo" name="Sendo.vn" size="md" className="bg-white" />
                  <SponsorLogo id="unicity" name="Unicity" size="md" className="bg-white" />
                  <SponsorLogo id="pacific-airlines" name="Pacific Airlines" size="md" className="bg-white" />
                  <SponsorLogo id="habeco" name="HABECO" size="md" className="bg-white" />
                  <SponsorLogo id="vinh-hao" name="Vĩnh Hảo" size="md" className="bg-white" />
                  <SponsorLogo id="bac-a-bank" name="Bắc Á Bank" size="md" className="bg-white" />
                </div>
              </div>

              {/* TIER 4: ĐỐI TÁC CÔNG NGHỆ, DU LỊCH & THƯƠNG MẠI */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-1.5">
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800">
                    ĐỐI TÁC KỸ THUẬT, THIẾT BỊ & DU LỊCH ĐỊA PHƯƠNG
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500">6 Đơn vị</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                  <SponsorLogo id="garmin" name="Garmin" size="sm" className="bg-white" />
                  <SponsorLogo id="revive" name="Revive" size="sm" className="bg-white" />
                  <SponsorLogo id="salomon" name="Salomon" size="sm" className="bg-white" />
                  <SponsorLogo id="traveloka" name="Traveloka" size="sm" className="bg-white" />
                  <SponsorLogo id="tiki" name="Tiki" size="sm" className="bg-white" />
                  <SponsorLogo id="khanh-hoa-tourism" name="Sở Du Lịch Khánh Hòa" size="sm" className="bg-white" />
                </div>
              </div>

              {/* Partnership Contact Callout */}
              <div className="bg-white border border-zinc-300 p-4 rounded text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-mono font-bold text-xs uppercase text-zinc-900">
                    QUÝ DOANH NGHIỆP MUỐN ĐỒNG HÀNH CÙNG VNEXPRESS MARATHON 2026?
                  </div>
                  <div className="text-xs text-zinc-500">
                    Gói tài trợ thương hiệu đồng hành cùng giải đấu và tiếp cận hơn 50 triệu lượt hiển thị truyền thông.
                  </div>
                </div>
                <a
                  href="mailto:vmarathon@vnexpress.net"
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs font-bold uppercase rounded transition-colors shrink-0 cursor-pointer"
                >
                  Liên hệ tài trợ →
                </a>
              </div>

            </div>
          </section>
        </main>

        {/* CỘT LOGO ĐỐI TÁC DÀNH RIÊNG (DEDICATED PARTNER SIDEBAR) - HIỂN THỊ RÕ RÀNG TRÊN MÀN HÌNH LỚN */}
        <SponsorSidebar onNavigateSection={handleNavigateSection} />
      </div>
      )}

      {/* Footer */}
      <Footer />

      </div>

      {/* Interactive Modals */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        initialCategory={registerCategory}
        initialDistance={registerDistance}
        onAddToCart={handleAddToCart}
      />

      <ResultModal
        runner={selectedRunnerResult}
        onClose={() => setSelectedRunnerResult(null)}
      />

      <PhotoDetailModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* User Login / Athlete Profile Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </div>
  );
}
