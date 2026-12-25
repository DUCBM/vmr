import React from 'react';

interface WireframePlaceholderProps {
  className?: string;
  label?: string;
  icon?: React.ReactNode;
  aspectRatio?: string;
  showDiagonal?: boolean;
  sublabel?: string;
  id?: string;
  onClick?: () => void;
}

export const WireframePlaceholder: React.FC<WireframePlaceholderProps> = ({
  className = '',
  label,
  icon,
  showDiagonal = true,
  sublabel,
  id,
  onClick,
}) => {
  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative overflow-hidden bg-zinc-100 border border-zinc-300 flex flex-col items-center justify-center select-none ${
        onClick ? 'cursor-pointer hover:bg-zinc-200/80 transition-colors' : ''
      } ${className}`}
    >
      {/* Schematic diagonal lines for wireframe */}
      {showDiagonal && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none text-zinc-300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 4" />
        </svg>
      )}

      {/* Content over wireframe */}
      <div className="relative z-10 flex flex-col items-center justify-center px-3 py-2 text-center text-zinc-700">
        {icon && <div className="mb-1 text-zinc-600">{icon}</div>}
        {label && <span className="text-xs font-semibold tracking-wide uppercase">{label}</span>}
        {sublabel && <span className="text-[10px] text-zinc-500 mt-0.5">{sublabel}</span>}
      </div>
    </div>
  );
};
