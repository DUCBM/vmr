import React, { useState } from 'react';
import { MapPin, Phone, Mail, QrCode, Smartphone, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-zinc-950 text-white border-t border-zinc-800 pt-10 pb-8 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Main 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Organization & Contacts (5 of 12 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-zinc-400 bg-zinc-900 text-white font-black text-sm flex items-center justify-center font-mono">
                VM
              </div>
              <div>
                <div className="text-sm font-bold tracking-tight uppercase font-mono">
                  VnExpress Marathon
                </div>
                <div className="text-[10px] text-zinc-400 tracking-wider font-mono">
                  HỆ THỐNG GIẢI CHẠY HÀNG ĐẦU VIỆT NAM
                </div>
              </div>
            </div>

            <div className="pt-2 text-xs text-zinc-300 space-y-2">
              <div className="font-semibold text-white uppercase text-[11px] font-mono tracking-wider">
                Thông tin giải Nha Trang 2026
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                <span className="text-zinc-400">
                  Địa chỉ: Tầng 4-5, Tòa nhà FPT, phố Duy Tân, Phường Dịch Vọng Hậu, Quận Cầu Giấy, Hà Nội
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span className="text-zinc-400">Điện thoại: </span>
                <strong className="text-white font-mono">1900 633003</strong>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span className="text-zinc-400">Email: </span>
                <a href="mailto:vmarathon@vnexpress.net" className="text-zinc-300 hover:text-white underline">
                  vmarathon@vnexpress.net
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Newsletter Subscription (4 of 12 cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider font-mono text-white">
              Nhận thông tin sự kiện
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Đăng ký để nhận thông báo sớm nhất về thời gian mở bán vé, cẩm nang đường chạy và thông tin ưu đãi.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center gap-1.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn..."
                  className="flex-1 px-3 py-2 bg-zinc-900 border border-zinc-700 focus:border-white rounded text-xs text-white placeholder:text-zinc-500 outline-none font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer shrink-0"
                >
                  Đăng ký
                </button>
              </div>

              {subscribed ? (
                <div className="text-[11px] text-zinc-300 font-mono">
                  ✓ Đã đăng ký nhận bản tin thành công!
                </div>
              ) : (
                <div className="text-[10px] text-zinc-500 leading-tight">
                  *Khi đăng ký, bạn đồng ý với <span className="underline cursor-pointer">điều khoản</span> của VnExpress Marathon.
                </div>
              )}
            </form>
          </div>

          {/* Column 3: App Download & QR (3 of 12 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider font-mono text-white">
              Tải ứng dụng VnExpress Marathon
            </div>

            <div className="flex items-center gap-3">
              {/* QR Code Wireframe Box */}
              <div className="w-20 h-20 bg-white p-1 rounded border border-zinc-700 flex flex-col items-center justify-center shrink-0">
                <QrCode className="w-14 h-14 text-zinc-900" />
                <span className="text-[8px] font-mono text-zinc-600 uppercase font-bold">Quét QR</span>
              </div>

              {/* App Stores */}
              <div className="space-y-1.5 flex-1">
                <div className="border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 p-1.5 rounded cursor-pointer transition-colors flex items-center gap-2">
                  <Smartphone className="w-3.5 h-3.5 text-zinc-400" />
                  <div>
                    <div className="text-[9px] text-zinc-400 leading-none">Download on the</div>
                    <div className="text-xs font-bold text-white font-mono leading-tight">App Store</div>
                  </div>
                </div>

                <div className="border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 p-1.5 rounded cursor-pointer transition-colors flex items-center gap-2">
                  <Smartphone className="w-3.5 h-3.5 text-zinc-400" />
                  <div>
                    <div className="text-[9px] text-zinc-400 leading-none">GET IT ON</div>
                    <div className="text-xs font-bold text-white font-mono leading-tight">Google Play</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Subtle Archived Seasons & Finished Races Row */}
        <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 font-semibold uppercase">Lưu trữ các chặng 2026 đã khép lại:</span>
            <span>VM TP.HCM (01/03) • VM Huế (05/04) • VM Quy Nhơn (07/06)</span>
          </div>
          <span className="text-zinc-600 text-[10px]">
            Hệ thống tự động lưu trữ kết quả & thư viện ảnh sau khi giải kết thúc
          </span>
        </div>

        {/* Bottom Copyright & Back to top */}
        <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
          <div>
            © 2019-2026. Toàn bộ bản quyền thuộc VnExpress Marathon.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
