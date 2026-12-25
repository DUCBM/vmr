import React from 'react';

export type SponsorId =
  | 'vnexpress'
  | 'fpt'
  | 'vietnam-airlines'
  | 'lazada'
  | '2balm'
  | 'irace'
  | 'sendo'
  | 'unicity'
  | 'pacific-airlines'
  | 'habeco'
  | 'vinh-hao'
  | 'bac-a-bank'
  | 'garmin'
  | 'revive'
  | 'traveloka'
  | 'tiki'
  | 'salomon'
  | 'khanh-hoa-tourism';

interface SponsorLogoProps {
  id: SponsorId | string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  showTierBadge?: boolean;
  tier?: string;
}

export const SponsorLogo: React.FC<SponsorLogoProps> = ({
  id,
  name,
  size = 'md',
  className = '',
  showTierBadge = false,
  tier,
}) => {
  const normId = id.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '');

  // Dimensional scale for logo box
  const sizeClasses = {
    xs: 'h-6 px-2 text-[9px]',
    sm: 'h-8 px-2.5 text-[10px]',
    md: 'h-10 sm:h-11 px-3 text-[11px]',
    lg: 'h-14 sm:h-16 px-4 text-xs',
  };

  const renderLogoGraphic = () => {
    switch (normId) {
      case 'vnexpress':
        return (
          <div className="flex items-center gap-1.5 select-none">
            {/* VnExpress stylized ruby red / dark mark */}
            <div className="w-5 h-5 bg-zinc-900 rounded-sm flex items-center justify-center text-white font-serif font-black text-xs leading-none">
              V
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif font-extrabold tracking-tight text-zinc-900 leading-tight text-[11px] sm:text-xs">
                VnExpress
              </span>
              <span className="text-[7px] font-mono uppercase tracking-widest text-zinc-500 leading-none">
                Báo Tiếng Việt
              </span>
            </div>
          </div>
        );

      case 'fpt':
      case 'fpt-online':
        return (
          <div className="flex items-center gap-1.5 select-none">
            {/* FPT Three Rhombus Mark */}
            <div className="flex items-center -space-x-1">
              <span className="w-2.5 h-3.5 bg-zinc-900 skew-x-[-15deg] rounded-2xs inline-block"></span>
              <span className="w-2.5 h-3.5 bg-zinc-600 skew-x-[-15deg] rounded-2xs inline-block"></span>
              <span className="w-2.5 h-3.5 bg-zinc-400 skew-x-[-15deg] rounded-2xs inline-block"></span>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-mono font-black text-zinc-900 text-[11px] sm:text-xs tracking-wider">
                FPT
              </span>
              <span className="text-[7px] font-mono uppercase tracking-widest text-zinc-500 leading-none">
                Online
              </span>
            </div>
          </div>
        );

      case 'vietnam-airlines':
        return (
          <div className="flex items-center gap-1.5 select-none">
            {/* Vietnam Airlines Lotus Silhouette */}
            <svg className="w-5 h-5 text-zinc-900 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C11.5 5.5 8 9 4 10C7 12 11 11 12 14C13 11 17 12 20 10C16 9 12.5 5.5 12 2ZM12 15C10.5 18 7 19.5 4 20C7.5 21 11 19.5 12 22C13 19.5 16.5 21 20 20C17 19.5 13.5 18 12 15Z" />
            </svg>
            <div className="flex flex-col text-left">
              <span className="font-serif font-black tracking-tight text-zinc-900 text-[10px] sm:text-[11px] uppercase">
                Vietnam Airlines
              </span>
              <span className="text-[7px] font-mono tracking-widest text-zinc-500 uppercase leading-none">
                National Flag Carrier
              </span>
            </div>
          </div>
        );

      case 'lazada':
        return (
          <div className="flex items-center gap-1.5 select-none">
            {/* Lazada Heartbox Icon */}
            <div className="w-5 h-5 border border-zinc-900 rounded-sm flex items-center justify-center bg-zinc-900 text-white font-bold text-[10px]">
              L
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans font-black tracking-tight text-zinc-900 text-[11px] sm:text-xs">
                Lazada
              </span>
              <span className="text-[7px] font-mono tracking-wider text-zinc-500 uppercase leading-none">
                E-Commerce
              </span>
            </div>
          </div>
        );

      case 'vinh-hao':
      case 'vĩnh-hảo':
        return (
          <div className="flex items-center gap-1.5 select-none">
            <div className="w-4 h-4 rounded-full border-2 border-zinc-900 flex items-center justify-center font-bold text-[8px] text-zinc-900">
              VH
            </div>
            <span className="font-sans font-black text-zinc-900 text-[11px] sm:text-xs tracking-wider">
              VĨNH HẢO
            </span>
          </div>
        );

      case 'garmin':
        return (
          <div className="flex items-center gap-1 select-none">
            <svg className="w-3.5 h-3.5 text-zinc-900" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12,2 22,22 12,17 2,22" />
            </svg>
            <span className="font-mono font-black text-zinc-900 text-[11px] sm:text-xs tracking-widest">
              GARMIN
            </span>
          </div>
        );

      case 'revive':
        return (
          <div className="flex items-center gap-1 select-none">
            <div className="w-3 h-3 rotate-45 bg-zinc-900"></div>
            <span className="font-sans font-black italic text-zinc-900 text-[11px] sm:text-xs tracking-wide">
              REVIVE
            </span>
          </div>
        );

      case 'irace':
      case 'iracevn':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="font-mono font-bold text-zinc-500 text-[10px]">i</span>
            <span className="font-mono font-black text-zinc-900 text-[11px] tracking-tight">RACE.vn</span>
          </div>
        );

      case '2balm':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="px-1 py-0.2 bg-zinc-900 text-white rounded-2xs font-mono font-bold text-[9px]">2</span>
            <span className="font-mono font-black text-zinc-900 text-[11px]">BALM</span>
          </div>
        );

      case 'sendo':
      case 'sendovn':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="w-3 h-3 rounded-full bg-zinc-900 inline-block"></span>
            <span className="font-sans font-bold text-zinc-900 text-[11px]">sendo.vn</span>
          </div>
        );

      case 'bac-a-bank':
      case 'bắc-á-bank':
        return (
          <div className="flex items-center gap-1.5 select-none">
            <div className="text-[10px] font-serif font-black text-zinc-900 border border-zinc-800 px-1 rounded-2xs">
              BAC A
            </div>
            <span className="font-sans font-extrabold text-zinc-900 text-[10px] tracking-wider">
              BANK
            </span>
          </div>
        );

      case 'unicity':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="font-serif font-black text-zinc-900 text-[11px] tracking-wider">
              UNICITY
            </span>
          </div>
        );

      case 'traveloka':
        return (
          <div className="flex items-center gap-1 select-none">
            <div className="w-3.5 h-3.5 rounded-full border border-zinc-900 flex items-center justify-center text-[7px] font-bold">
              ✈
            </div>
            <span className="font-sans font-bold text-zinc-900 text-[10px]">traveloka</span>
          </div>
        );

      case 'tiki':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="font-mono font-black text-zinc-900 text-[11px] tracking-tight">tiki</span>
          </div>
        );

      case 'pacific-airlines':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="font-serif font-bold text-zinc-900 text-[10px] uppercase">Pacific Airlines</span>
          </div>
        );

      case 'habeco':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="font-mono font-black text-zinc-900 text-[11px] tracking-wider">HABECO</span>
          </div>
        );

      case 'salomon':
        return (
          <div className="flex items-center gap-1 select-none">
            <span className="font-sans font-black tracking-widest text-zinc-900 text-[10px] uppercase">
              SALOMON
            </span>
          </div>
        );

      case 'khanh-hoa-tourism':
        return (
          <div className="flex flex-col text-left select-none leading-none">
            <span className="font-serif font-bold text-zinc-900 text-[9px]">SỞ DU LỊCH</span>
            <span className="font-mono font-bold text-zinc-600 text-[8px]">KHÁNH HÒA</span>
          </div>
        );

      default:
        return (
          <div className="flex items-center gap-1.5 select-none">
            <div className="w-3.5 h-3.5 border border-zinc-700 bg-zinc-100 rounded-2xs flex items-center justify-center text-[8px] font-mono font-bold text-zinc-600">
              ⬡
            </div>
            <span className="font-mono font-bold text-zinc-900 text-[11px] truncate max-w-[110px]">
              {name || id}
            </span>
          </div>
        );
    }
  };

  return (
    <div
      title={name || id}
      className={`group relative border border-zinc-300 bg-white hover:border-zinc-900 hover:shadow-xs rounded transition-all flex items-center justify-center cursor-default ${sizeClasses[size]} ${className}`}
    >
      {/* Wireframe Logo Asset Indicator badge */}
      <span className="absolute -top-1.5 -right-1 text-[7px] font-mono text-zinc-400 bg-white px-0.5 border border-zinc-200 rounded-2xs opacity-0 group-hover:opacity-100 transition-opacity">
        LOGO
      </span>

      {/* Actual Rendered Vector Logo Frame */}
      <div className="flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
        {renderLogoGraphic()}
      </div>

      {showTierBadge && tier && (
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[7px] font-mono uppercase bg-zinc-100 text-zinc-600 border border-zinc-300 px-1 rounded-2xs whitespace-nowrap">
          {tier}
        </span>
      )}
    </div>
  );
};
