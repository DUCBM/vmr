import React, { useState } from 'react';
import { Map, Navigation, Clock, Droplets, HeartPulse, Flag, Compass, Layers } from 'lucide-react';
import { WireframePlaceholder } from './WireframePlaceholder';

export const RouteMap: React.FC = () => {
  const [activeDistance, setActiveDistance] = useState<'42KM' | '21KM' | '10KM' | '5KM'>('42KM');

  const routeDetails = {
    '42KM': {
      label: '42.195 KM // FULL MARATHON',
      startTime: '02:30 AM',
      cutoffTime: '09:00 AM (6h30)',
      waterStations: '18 Trạm tiếp nước',
      medicalPoints: '12 Trạm y tế',
      elevationGain: '+85m',
      description: 'Chạy dọc toàn bộ tuyến đường ven biển Trần Phú - Phạm Văn Đồng, qua cầu Trần Phú và đèo Lương Sơn đón bình minh tuyệt đẹp.',
    },
    '21KM': {
      label: '21.097 KM // HALF MARATHON',
      startTime: '03:45 AM',
      cutoffTime: '07:15 AM (3h30)',
      waterStations: '9 Trạm tiếp nước',
      medicalPoints: '6 Trạm y tế',
      elevationGain: '+35m',
      description: 'Cung đường ven biển ngắm trọn vẹn vịnh Nha Trang với mặt đường nhựa phẳng phiu, gió biển mát lành.',
    },
    '10KM': {
      label: '10.000 KM // 10K RACE',
      startTime: '05:00 AM',
      cutoffTime: '07:00 AM (2h00)',
      waterStations: '4 Trạm tiếp nước',
      medicalPoints: '3 Trạm y tế',
      elevationGain: '+15m',
      description: 'Cung đường tốc độ lý tưởng cho runner bứt phá kỷ lục cá nhân (PB) ven vịnh biển Nha Trang.',
    },
    '5KM': {
      label: '5.000 KM // 5K FUN RUN',
      startTime: '05:30 AM',
      cutoffTime: '07:00 AM (1h30)',
      waterStations: '2 Trạm tiếp nước',
      medicalPoints: '2 Trạm y tế',
      elevationGain: '+5m',
      description: 'Đường chạy lễ hội dành cho mọi lứa tuổi và gia đình, trải nghiệm không khí náo nhiệt buổi sớm.',
    },
  };

  const currentInfo = routeDetails[activeDistance];

  return (
    <section id="map" className="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
              BẢN ĐỒ ĐƯỜNG CHẠY
            </h2>
            <p className="text-xs text-zinc-600 mt-0.5">
              Đường chạy đạt chuẩn quốc tế Hiệp hội Marathon Quốc tế (AIMS) và Liên đoàn Điền kinh Việt Nam
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-600">
            <Layers className="w-3.5 h-3.5" />
            <span>CỰ LY ĐANG XEM: {activeDistance}</span>
          </div>
        </div>

        {/* Main Map Interactive Box */}
        <div className="border-2 border-zinc-800 bg-zinc-950 rounded overflow-hidden relative shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            
            {/* Left Info Overlay Card (As seen in the official mockup design) */}
            <div className="lg:col-span-4 bg-zinc-900 border-r border-zinc-800 p-5 sm:p-6 text-white flex flex-col justify-between z-10">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1">
                  OFFICIAL COURSE MAP 2026
                </div>
                <div className="text-xl font-black uppercase tracking-tight text-white font-mono">
                  VNEXPRESS MARATHON
                </div>
                <div className="text-sm font-bold text-zinc-300 uppercase tracking-wide">
                  NHA TRANG // {activeDistance}
                </div>

                {/* Specs Box */}
                <div className="mt-5 space-y-3 pt-4 border-t border-zinc-800 text-xs">
                  <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Giờ xuất phát:</span>
                    </span>
                    <span className="font-mono font-bold text-white">{currentInfo.startTime}</span>
                  </div>

                  <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Flag className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Đóng đường chạy (COT):</span>
                    </span>
                    <span className="font-mono font-bold text-white">{currentInfo.cutoffTime}</span>
                  </div>

                  <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Tiếp nước & điện giải:</span>
                    </span>
                    <span className="font-mono font-medium text-white">{currentInfo.waterStations}</span>
                  </div>

                  <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <HeartPulse className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Trạm y tế & cấp cứu:</span>
                    </span>
                    <span className="font-mono font-medium text-white">{currentInfo.medicalPoints}</span>
                  </div>

                  <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Độ cao tích lũy (Gain):</span>
                    </span>
                    <span className="font-mono font-bold text-white">{currentInfo.elevationGain}</span>
                  </div>
                </div>

                <p className="mt-4 text-xs text-zinc-400 leading-relaxed">
                  {currentInfo.description}
                </p>
              </div>

              {/* Action buttons inside card */}
              <div className="mt-6 pt-3 border-t border-zinc-800 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => alert(`Tải sơ đồ GPX cự ly ${activeDistance}`)}
                  className="flex-1 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-wider rounded transition-colors text-center cursor-pointer"
                >
                  Tải file GPX
                </button>
                <button
                  type="button"
                  onClick={() => alert(`Xem chi tiết trạm tiếp tế ${activeDistance}`)}
                  className="px-3 py-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-xs rounded transition-colors cursor-pointer"
                >
                  Trạm tiếp tế
                </button>
              </div>
            </div>

            {/* Right Map Canvas Schematic View (Wireframe Vector Map) */}
            <div className="lg:col-span-8 bg-zinc-950 relative flex items-center justify-center p-6 overflow-hidden">
              
              {/* Background Coordinate Grid */}
              <div className="absolute inset-0 opacity-15">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="map-coord-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-coord-grid)" />
                </svg>
              </div>

              {/* Coastal Shoreline and Track schematic */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                
                {/* SVG Route schematic */}
                <div className="w-full max-w-xl aspect-16/9 relative border border-zinc-800 bg-zinc-900/90 rounded p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Compass className="w-3 h-3" />
                      <span>VỊNH NHA TRANG (BIỂN ĐÔNG)</span>
                    </span>
                    <span className="border border-zinc-700 px-1.5 py-0.5 rounded">TỈ LỆ 1:25.000</span>
                  </div>

                  {/* SVG Path Route with Waypoints */}
                  <div className="relative w-full h-44 flex items-center justify-center my-2">
                    <svg className="w-full h-full" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Coastline wavy contour */}
                      <path
                        d="M 10 140 Q 90 90, 160 110 T 280 60 T 390 20"
                        stroke="#3f3f46"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      
                      {/* Marathon Active Track Line */}
                      <path
                        d="M 30 135 C 80 110, 140 100, 200 70 S 300 40, 370 25"
                        stroke="#ffffff"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Elevation peaks or secondary loop for 42K */}
                      {activeDistance === '42KM' && (
                        <path
                          d="M 200 70 C 230 40, 270 30, 310 50 S 360 80, 380 40"
                          stroke="#a1a1aa"
                          strokeWidth="2"
                          strokeDasharray="3 3"
                        />
                      )}

                      {/* Start / Finish waypoint: Quảng trường 2/4 */}
                      <g transform="translate(30, 135)">
                        <circle cx="0" cy="0" r="7" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                        <circle cx="0" cy="0" r="3" fill="#18181b" />
                        <text x="12" y="4" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                          START/FINISH
                        </text>
                      </g>

                      {/* KM Markers */}
                      <g transform="translate(140, 100)">
                        <circle cx="0" cy="0" r="4" fill="#a1a1aa" />
                        <text x="6" y="-6" fill="#a1a1aa" fontSize="8" fontFamily="monospace">
                          KM 10
                        </text>
                      </g>

                      <g transform="translate(260, 50)">
                        <circle cx="0" cy="0" r="4" fill="#a1a1aa" />
                        <text x="6" y="-6" fill="#a1a1aa" fontSize="8" fontFamily="monospace">
                          KM 21
                        </text>
                      </g>

                      {/* Turnaround point */}
                      <g transform="translate(370, 25)">
                        <rect x="-5" y="-5" width="10" height="10" fill="#ffffff" />
                        <text x="-40" y="-10" fill="#ffffff" fontSize="8" fontFamily="monospace">
                          QUAY ĐẦU (U-TURN)
                        </text>
                      </g>
                    </svg>
                  </div>

                  {/* Elevation Profile Schematic Bar at bottom */}
                  <div className="border-t border-zinc-800 pt-2 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <div>TRẦN PHÚ (KM 0)</div>
                    <div className="flex-1 mx-3 h-1 bg-zinc-800 rounded relative">
                      <div className="h-full bg-zinc-500 rounded" style={{ width: '75%' }}></div>
                    </div>
                    <div>ĐÈO LƯƠNG SƠN (KM 25)</div>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-zinc-500 mt-2">
                  [ SƠ ĐỒ KỸ THUẬT: ĐƯỜNG CHẠY VEN BIỂN NHA TRANG KHÉP KÍN 100% ]
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4 Distance Cards Below Main Map */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {(['42KM', '21KM', '10KM', '5KM'] as const).map((dist) => {
            const isSelected = activeDistance === dist;
            return (
              <button
                key={dist}
                type="button"
                onClick={() => setActiveDistance(dist)}
                className={`p-3.5 border text-left rounded transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-zinc-950 bg-zinc-900 text-white shadow-md'
                    : 'border-zinc-300 bg-white hover:border-zinc-600 hover:bg-zinc-50 text-zinc-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg sm:text-xl font-black tracking-tight">
                      {dist}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {dist === '42KM' ? 'Full' : dist === '21KM' ? 'Half' : 'Road'}
                    </span>
                  </div>
                  <div className={`text-xs mt-1 font-medium ${isSelected ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {routeDetails[dist].label}
                  </div>
                </div>

                <div
                  className={`mt-3 pt-2 border-t text-[11px] font-mono flex items-center justify-between ${
                    isSelected ? 'border-zinc-800 text-zinc-400' : 'border-zinc-200 text-zinc-500'
                  }`}
                >
                  <span>Xuất phát:</span>
                  <span className="font-bold">{routeDetails[dist].startTime}</span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
