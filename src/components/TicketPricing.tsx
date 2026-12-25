import React, { useState, useEffect } from 'react';
import { Tag, Clock, Users, ArrowRight, ShieldCheck, Check, ShoppingBag, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { CartItem, PricingTier } from '../types';

interface TicketPricingProps {
  onOpenRegister: (category?: string, distance?: string) => void;
  onAddToCart?: (item: CartItem) => void;
}

export const TicketPricing: React.FC<TicketPricingProps> = ({ onOpenRegister, onAddToCart }) => {
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    api.pricing.getTiers().then((res) => {
      if (isMounted && res.success) {
        setPricingTiers(res.data);
        setIsLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);
  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 30,
    minutes: 30,
    seconds: 29,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="pricing" className="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
              BẢNG GIÁ VÉ
            </h2>
            <p className="text-xs text-zinc-600 mt-0.5">
              Giai đoạn đăng ký chính thức với ưu đãi vé Early Bird cho cá nhân và nhóm chạy
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-500">
            GIẢI: NHA TRANG 2026
          </div>
        </div>

        {/* Stage Timeline Ribbon & Live Countdown */}
        <div className="border border-zinc-400 bg-zinc-50 rounded p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Active Phase with Countdown */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-zinc-900 text-white px-4 py-2 rounded">
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">GIAI ĐOẠN ĐANG MỞ</div>
              <div className="text-sm font-black uppercase font-mono">EARLY BIRD</div>
              <div className="text-[11px] text-zinc-300 font-mono">1/2 → 28/2/2026</div>
            </div>

            {/* Countdown Blocks */}
            <div className="flex items-center gap-1.5 font-mono">
              <div className="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">
                <div className="text-base font-bold text-zinc-900">{timeLeft.days}</div>
                <div className="text-[9px] text-zinc-500 uppercase">ngày</div>
              </div>
              <span className="text-zinc-400 font-bold">:</span>
              <div className="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">
                <div className="text-base font-bold text-zinc-900">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-[9px] text-zinc-500 uppercase">giờ</div>
              </div>
              <span className="text-zinc-400 font-bold">:</span>
              <div className="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">
                <div className="text-base font-bold text-zinc-900">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-[9px] text-zinc-500 uppercase">phút</div>
              </div>
              <span className="text-zinc-400 font-bold">:</span>
              <div className="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">
                <div className="text-base font-bold text-zinc-900">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-[9px] text-zinc-500 uppercase">giây</div>
              </div>
            </div>
          </div>

          {/* Subsequent Phases Indicator */}
          <div className="flex items-center gap-3 overflow-x-auto text-xs font-mono text-zinc-500 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-200">
            <div className="p-2 border border-zinc-300 rounded bg-white">
              <div className="font-bold text-zinc-800">REGULAR</div>
              <div className="text-[10px] text-zinc-500">1/2 → 28/2/2026</div>
            </div>
            <div className="p-2 border border-zinc-300 rounded bg-white">
              <div className="font-bold text-zinc-800">LATE</div>
              <div className="text-[10px] text-zinc-500">1/2 → 28/2/2026</div>
            </div>
            <div className="p-2 border border-dashed border-zinc-300 rounded bg-zinc-100 opacity-60">
              <div className="font-bold text-zinc-600 line-through">SUPER EARLY BIRD</div>
              <div className="text-[10px] text-zinc-400">Hết hạn</div>
            </div>
          </div>
        </div>

        {/* 4 Distance Pricing Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-zinc-100 border border-zinc-200 rounded p-5"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pricingTiers.map((tier) => (
            <div
              key={tier.distance}
              className={`border rounded p-5 flex flex-col justify-between transition-all bg-white ${
                tier.highlight
                  ? 'border-2 border-zinc-900 shadow-sm'
                  : 'border-zinc-300 hover:border-zinc-600'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-black text-zinc-900">
                    {tier.distance}
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded text-zinc-700">
                    AIMS Track
                  </span>
                </div>

                <div className="mt-4 pb-3 border-b border-zinc-200">
                  <div className="text-2xl font-bold font-mono text-zinc-900">
                    {tier.price}{' '}
                    <span className="text-xs font-normal text-zinc-500 uppercase">vnđ</span>
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">Đã bao gồm VAT & phí racekit</div>
                </div>

                {/* What's included in ticket */}
                <div className="mt-4 space-y-2 text-xs text-zinc-600">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-zinc-800 shrink-0" />
                    <span>Áo thi đấu chính thức (Singlet/T-shirt)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-zinc-800 shrink-0" />
                    <span>BIB điện tử tích hợp chip tính giờ</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-zinc-800 shrink-0" />
                    <span>Huy chương hoàn thành sau khi về đích</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-zinc-800 shrink-0" />
                    <span>Bảo hiểm & tiếp tế đường chạy tiêu chuẩn</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-200 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenRegister('individual', tier.distance)}
                  className={`flex-1 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center font-mono ${
                    tier.highlight
                      ? 'bg-zinc-900 hover:bg-black text-white'
                      : 'bg-zinc-100 hover:bg-zinc-900 hover:text-white border border-zinc-300 text-zinc-900'
                  }`}
                >
                  Đăng ký
                </button>
                {onAddToCart && (
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        id: `ticket_${tier.distance}_${Date.now()}`,
                        type: 'ticket',
                        title: `Vé VM Nha Trang 2026 - ${tier.distance}`,
                        subtitle: 'Hạng Cá nhân Early Bird • Đã gồm Racekit',
                        distance: tier.distance,
                        price: tier.priceNum,
                        quantity: 1,
                        shirtSize: 'L',
                      })
                    }
                    className="p-2.5 border border-zinc-300 hover:border-zinc-900 bg-white hover:bg-zinc-100 rounded text-zinc-700 hover:text-black transition-colors cursor-pointer shrink-0"
                    title={`Thêm vé ${tier.distance} vào giỏ hàng`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        )}

        {/* Promotional Discount Cards (As featured in the mockup) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          
          {/* Card 1: Group Registration (-25%) */}
          <div className="border border-zinc-300 bg-white p-5 rounded relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-block bg-zinc-900 text-white font-mono font-bold text-xs px-2 py-0.5 rounded mb-2">
                  -25%
                </div>
                <h3 className="text-base font-black uppercase tracking-tight text-zinc-900 font-mono">
                  ĐĂNG KÝ THEO NHÓM
                </h3>
                <p className="text-xs text-zinc-600 mt-1 max-w-sm">
                  Dành cho các câu lạc bộ (CLB), doanh nghiệp và đội nhóm chạy từ 10 thành viên trở lên.
                </p>
              </div>
              <Users className="w-8 h-8 text-zinc-400 shrink-0 ml-3" />
            </div>

            <div className="mt-5 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => onOpenRegister('group')}
                className="w-full py-2.5 border border-zinc-400 hover:border-zinc-900 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors cursor-pointer text-center"
              >
                Tham gia nhóm
              </button>
            </div>
          </div>

          {/* Card 2: FPT Members (-20%) */}
          <div className="border border-zinc-300 bg-white p-5 rounded relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-block bg-zinc-900 text-white font-mono font-bold text-xs px-2 py-0.5 rounded mb-2">
                  -20%
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-black font-mono text-sm tracking-widest text-zinc-900 border border-zinc-400 px-1.5 py-0.2 rounded">
                    FPT
                  </span>
                  <h3 className="text-base font-black uppercase tracking-tight text-zinc-900 font-mono">
                    THÀNH VIÊN FPT
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 mt-1 max-w-sm">
                  Đặc quyền dành riêng cho cán bộ nhân viên thuộc Tập đoàn FPT trên toàn quốc.
                </p>
              </div>
              <ShieldCheck className="w-8 h-8 text-zinc-400 shrink-0 ml-3" />
            </div>

            <div className="mt-5 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => onOpenRegister('fpt')}
                className="w-full py-2.5 border border-zinc-400 hover:border-zinc-900 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors cursor-pointer text-center"
              >
                Đăng ký chạy
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
