import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, ChevronLeft, ExternalLink, Award } from 'lucide-react';
import { SponsorLogo } from './SponsorLogo';

interface SponsorSidebarProps {
  onNavigateSection?: (sectionId: string) => void;
}

export const SponsorSidebar: React.FC<SponsorSidebarProps> = ({ onNavigateSection }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleScrollToSponsors = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection('sponsors');
    } else {
      document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      id="sidebar-partners"
      aria-label="Cột đối tác và nhà tài trợ chính thức"
      className={`hidden xl:flex flex-col shrink-0 border-l border-zinc-300 bg-white transition-all duration-200 sticky top-14 self-start h-[calc(100vh-3.5rem)] z-30 ${
        isCollapsed ? 'w-10' : 'w-56 2xl:w-64'
      }`}
    >
      {/* Top Sidebar Header Bar */}
      <div className="p-2.5 border-b border-zinc-300 bg-zinc-100 flex items-center justify-between gap-1 select-none">
        {!isCollapsed && (
          <div className="flex items-center gap-1.5 overflow-hidden">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-zinc-900 truncate">
              ĐỐI TÁC & TỔ CHỨC
            </span>
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 rounded transition-colors cursor-pointer ml-auto"
          title={isCollapsed ? 'Mở rộng cột logo đối tác' : 'Thu gọn cột logo'}
          aria-label={isCollapsed ? 'Mở rộng' : 'Thu gọn'}
        >
          {isCollapsed ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>
      </div>

      {isCollapsed ? (
        /* Collapsed Mode: Clean vertical indicator strip */
        <div
          onClick={() => setIsCollapsed(false)}
          className="flex-1 flex flex-col items-center justify-between py-4 cursor-pointer hover:bg-zinc-50 transition-colors group"
          title="Nhấn để mở rộng danh sách Logo Đối tác"
        >
          <div className="w-2 h-2 rounded-full bg-zinc-900 mb-2"></div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 group-hover:text-zinc-900 [writing-mode:vertical-rl] rotate-180">
            ĐỐI TÁC CHÍNH THỨC
          </span>
          <span className="text-[10px] font-mono font-bold text-zinc-700">[+]</span>
        </div>
      ) : (
        /* Expanded Mode: Clear, dedicated vertical logo showcases by tier */
        <div className="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin scrollbar-thumb-zinc-300">
          
          {/* TIER 1: ĐƠN VỊ TỔ CHỨC (HOSTS) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1">
              <span>ĐƠN VỊ TỔ CHỨC</span>
              <span className="text-zinc-500 font-normal">Official Host</span>
            </div>
            <div className="space-y-1.5 pt-0.5">
              <SponsorLogo id="vnexpress" name="Báo điện tử VnExpress" size="md" className="w-full bg-white shadow-2xs" />
              <SponsorLogo id="fpt" name="FPT Online" size="md" className="w-full bg-white shadow-2xs" />
            </div>
          </div>

          {/* TIER 2: TÀI TRỢ VÀNG (GOLD PARTNERS) */}
          <div className="space-y-1.5 pt-1 border-t border-zinc-200">
            <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1">
              <div className="flex items-center gap-1">
                <Award className="w-3 h-3 text-zinc-700" />
                <span>TÀI TRỢ VÀNG</span>
              </div>
              <span className="text-zinc-500 font-normal">Gold Tier</span>
            </div>
            <div className="space-y-1.5 pt-0.5">
              <SponsorLogo id="vietnam-airlines" name="Vietnam Airlines" size="md" className="w-full bg-white shadow-2xs" />
              <SponsorLogo id="lazada" name="Lazada" size="md" className="w-full bg-white shadow-2xs" />
            </div>
          </div>

          {/* TIER 3: ĐỒNG HÀNH & BẠC (SILVER/CO-SPONSORS) */}
          <div className="space-y-1.5 pt-1 border-t border-zinc-200">
            <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1">
              <span>ĐỐI TÁC ĐỒNG HÀNH</span>
              <span className="text-zinc-500 font-normal">Co-Sponsors</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              <SponsorLogo id="2balm" name="2BALM" size="sm" className="w-full bg-white" />
              <SponsorLogo id="irace" name="iRace" size="sm" className="w-full bg-white" />
              <SponsorLogo id="sendo" name="Sendo" size="sm" className="w-full bg-white" />
              <SponsorLogo id="unicity" name="Unicity" size="sm" className="w-full bg-white" />
              <SponsorLogo id="vinh-hao" name="Vĩnh Hảo" size="sm" className="w-full bg-white" />
              <SponsorLogo id="bac-a-bank" name="Bắc Á Bank" size="sm" className="w-full bg-white" />
            </div>
          </div>

          {/* TIER 4: DU LỊCH & THIẾT BỊ (TECH & TOURISM) */}
          <div className="space-y-1.5 pt-1 border-t border-zinc-200">
            <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1">
              <span>DU LỊCH & THIẾT BỊ</span>
              <span className="text-zinc-500 font-normal">Supporters</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              <SponsorLogo id="garmin" name="Garmin" size="xs" className="w-full bg-white" />
              <SponsorLogo id="revive" name="Revive" size="xs" className="w-full bg-white" />
              <SponsorLogo id="traveloka" name="Traveloka" size="xs" className="w-full bg-white" />
              <SponsorLogo id="salomon" name="Salomon" size="xs" className="w-full bg-white" />
            </div>
          </div>

          {/* Footer Callout inside Sidebar */}
          <div className="pt-2 border-t border-zinc-200 text-center">
            <button
              onClick={handleScrollToSponsors}
              className="w-full py-1.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded font-mono text-[10px] font-bold text-zinc-800 transition-colors cursor-pointer flex items-center justify-center gap-1"
            >
              <span>Xem tất cả (18+)</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </button>
            <div className="text-[8px] font-mono text-zinc-400 mt-1">
              AIMS & World Athletics Certified
            </div>
          </div>

        </div>
      )}
    </aside>
  );
};
