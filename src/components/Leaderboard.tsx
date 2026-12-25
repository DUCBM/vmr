import React, { useState, useEffect, useCallback } from 'react';
import { Trophy, ChevronDown, ChevronUp, User, Medal, Clock, Zap, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { api } from '../services/api';
import { RunnerRank } from '../types';

interface LeaderboardProps {
  onSelectRunner: (runner: RunnerRank) => void;
  isArchiveMode?: boolean;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onSelectRunner, isArchiveMode = false }) => {
  const [activeDistance, setActiveDistance] = useState<'42K' | '21K' | '10K' | '5K'>('42K');
  const [showTop50, setShowTop50] = useState(false);
  const [runners, setRunners] = useState<RunnerRank[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResults = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.leaderboard.getResults({ distance: activeDistance });
      if (response.success) {
        setRunners(response.data);
      } else {
        setError(response.message || 'Không thể tải bảng xếp hạng');
      }
    } catch {
      setError('Đã xảy ra lỗi khi kết nối tới máy chủ');
    } finally {
      setIsLoading(false);
    }
  }, [activeDistance]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  // Phân tách VĐV Nam và Nữ
  const menRunners = runners.filter((r) => r.gender === 'M');
  const menPodium1 = menRunners.find((r) => r.rank === 1);
  const menPodium2 = menRunners.find((r) => r.rank === 2);
  const menPodium3 = menRunners.find((r) => r.rank === 3);
  const menRanks4To10 = menRunners.filter((r) => r.rank >= 4 && r.rank <= (showTop50 ? 20 : 10));

  const womenRunners = runners.filter((r) => r.gender === 'F');
  const womenPodium1 = womenRunners.find((r) => r.rank === 1);
  const womenPodium2 = womenRunners.find((r) => r.rank === 2);
  const womenPodium3 = womenRunners.find((r) => r.rank === 3);
  const womenRanks4To10 = womenRunners.filter((r) => r.rank >= 4 && r.rank <= (showTop50 ? 20 : 10));

  return (
    <section id="leaderboard" className="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-3">
          <div>
            <div className="inline-block mb-1">
              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ${
                isArchiveMode
                  ? 'bg-zinc-100 text-zinc-700 border-zinc-300'
                  : 'bg-zinc-900 text-white border-zinc-900'
              }`}>
                {isArchiveMode ? 'LƯU TRỮ PODIUM 2025' : 'KẾT QUẢ PODIUM CHÍNH THỨC 2026'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
              {isArchiveMode ? 'BẢNG XẾP HẠNG MÙA GIẢI 2025' : 'BẢNG XẾP HẠNG PODIUM 2026'}
            </h2>
            <p className="text-xs text-zinc-600 mt-0.5">
              {isArchiveMode
                ? 'Vinh danh thành tích các nhà vô địch mùa giải trước - Cột mốc đối chiếu thành tích cho runner mùa 2026'
                : 'Kết quả cập nhật theo hệ thống tính giờ điện tử chiptime tiêu chuẩn AIMS'}
            </p>
          </div>

          {/* Distance Tabs */}
          <div className="flex items-center border border-zinc-400 bg-zinc-100 p-0.5 rounded">
            {(['42K', '21K', '10K', '5K'] as const).map((dist) => (
              <button
                key={dist}
                type="button"
                onClick={() => setActiveDistance(dist)}
                className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded transition-colors cursor-pointer ${
                  activeDistance === dist
                    ? 'bg-zinc-900 text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200'
                }`}
              >
                {dist}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING STATE */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
            {[1, 2].map((col) => (
              <div key={col} className="border border-zinc-200 bg-zinc-50 p-6 rounded space-y-4">
                <div className="h-5 bg-zinc-200 rounded w-1/3 mx-auto"></div>
                <div className="grid grid-cols-3 gap-2 items-end pt-8">
                  <div className="h-24 bg-zinc-200 rounded-t"></div>
                  <div className="h-32 bg-zinc-300 rounded-t"></div>
                  <div className="h-20 bg-zinc-200 rounded-t"></div>
                </div>
                <div className="space-y-2 pt-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 bg-zinc-200 rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!isLoading && error && (
          <div className="p-8 text-center border border-red-200 bg-red-50 rounded space-y-3">
            <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-sm font-semibold text-red-700">{error}</p>
            <button
              onClick={fetchResults}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-mono font-bold rounded transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Thử lại</span>
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !error && runners.length === 0 && (
          <div className="p-12 text-center border border-zinc-200 bg-zinc-50 rounded space-y-3">
            <Trophy className="w-10 h-10 text-zinc-400 mx-auto" />
            <h3 className="text-sm font-bold uppercase font-mono text-zinc-800">
              Chưa có dữ liệu thành tích cho cự ly {activeDistance}
            </h3>
            <p className="text-xs text-zinc-500">
              Ban tổ chức đang tổng hợp chip-time từ các trạm checkpoint. Vui lòng quay lại sau ít phút.
            </p>
          </div>
        )}

        {/* SUCCESS DATA STATE: Two Columns (Nam / Nữ) */}
        {!isLoading && !error && runners.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            
            {/* CỘT 1: XẾP HẠNG NAM */}
            <div className="border border-zinc-300 bg-zinc-50/70 p-5 rounded flex flex-col">
              <div className="text-center mb-6">
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center justify-center gap-2">
                  <Trophy className="w-4 h-4 text-zinc-700" />
                  <span>XẾP HẠNG NAM</span>
                  <span className="text-xs text-zinc-500 font-normal">({activeDistance})</span>
                </h3>
              </div>

              {/* Podium Visual (2 - 1 - 3) */}
              <div className="grid grid-cols-3 gap-2 items-end mb-8 pt-4">
                
                {/* Step 2 (Left) */}
                {menPodium2 ? (
                  <div
                    onClick={() => onSelectRunner(menPodium2)}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full border-2 border-zinc-400 bg-white flex items-center justify-center relative mb-2 shadow-xs group-hover:border-zinc-800 transition-colors">
                      <User className="w-7 h-7 text-zinc-400" />
                      <span className="absolute -top-1.5 -right-1.5 bg-zinc-800 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        2
                      </span>
                    </div>
                    <div className="text-xs font-bold text-zinc-900 text-center truncate max-w-full">
                      {menPodium2.name}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-600 bg-white border border-zinc-300 px-1.5 py-0.5 rounded mt-1">
                      {menPodium2.finishTime}
                    </div>
                    <div className="w-full h-20 bg-zinc-200 border-2 border-zinc-300 border-b-0 rounded-t flex items-center justify-center mt-2">
                      <span className="text-3xl font-black font-mono text-zinc-400">2</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-20 bg-zinc-100 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>
                )}

                {/* Step 1 (Center) */}
                {menPodium1 ? (
                  <div
                    onClick={() => onSelectRunner(menPodium1)}
                    className="flex flex-col items-center cursor-pointer group -mt-4"
                  >
                    <div className="w-18 h-18 rounded-full border-2 border-zinc-900 bg-white flex items-center justify-center relative mb-2 shadow-sm group-hover:scale-105 transition-transform">
                      <User className="w-9 h-9 text-zinc-800" />
                      <div className="absolute -top-2 bg-zinc-900 text-white font-mono text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1 border border-zinc-700">
                        <Trophy className="w-3 h-3 text-amber-400" />
                        <span>1</span>
                      </div>
                    </div>
                    <div className="text-sm font-black text-zinc-900 text-center truncate max-w-full">
                      {menPodium1.name}
                    </div>
                    <div className="font-mono text-xs font-bold text-zinc-900 bg-zinc-200 border border-zinc-400 px-2 py-0.5 rounded mt-1">
                      {menPodium1.finishTime}
                    </div>
                    <div className="w-full h-28 bg-zinc-900 text-white border-2 border-zinc-900 border-b-0 rounded-t flex flex-col items-center justify-center mt-2 shadow-md">
                      <span className="text-4xl font-black font-mono">1</span>
                      <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">CHAMPION</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-28 bg-zinc-200 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>
                )}

                {/* Step 3 (Right) */}
                {menPodium3 ? (
                  <div
                    onClick={() => onSelectRunner(menPodium3)}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-300 bg-white flex items-center justify-center relative mb-2 shadow-xs group-hover:border-zinc-800 transition-colors">
                      <User className="w-6 h-6 text-zinc-400" />
                      <span className="absolute -top-1.5 -right-1.5 bg-zinc-700 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        3
                      </span>
                    </div>
                    <div className="text-xs font-bold text-zinc-900 text-center truncate max-w-full">
                      {menPodium3.name}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-600 bg-white border border-zinc-300 px-1.5 py-0.5 rounded mt-1">
                      {menPodium3.finishTime}
                    </div>
                    <div className="w-full h-16 bg-zinc-200 border-2 border-zinc-300 border-b-0 rounded-t flex items-center justify-center mt-2">
                      <span className="text-3xl font-black font-mono text-zinc-400">3</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-16 bg-zinc-100 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>
                )}

              </div>

              {/* List Ranks 4 to 10 Table */}
              <div className="space-y-1.5 border-t border-zinc-300 pt-3">
                {menRanks4To10.map((runner) => (
                  <div
                    key={runner.bib}
                    onClick={() => onSelectRunner(runner)}
                    className="flex items-center justify-between p-2.5 bg-white border border-zinc-200 hover:border-zinc-500 rounded transition-colors cursor-pointer text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-zinc-100 border border-zinc-300 flex items-center justify-center font-mono font-bold text-[11px] text-zinc-700 shrink-0">
                        {runner.rank}
                      </span>
                      <div className="w-6 h-6 rounded-full bg-zinc-100 border border-zinc-300 flex items-center justify-center shrink-0">
                        <User className="w-3.5 h-3.5 text-zinc-500" />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900">{runner.name}</div>
                        <div className="text-[10px] font-mono text-zinc-500">BIB {runner.bib}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-[11px]">
                      <div className="text-zinc-900 font-bold">Finish: {runner.finishTime}</div>
                      <div className="text-zinc-500 text-[10px]">Pace: {runner.pace}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Expand / Collapse Top 50 */}
              <button
                type="button"
                onClick={() => setShowTop50(!showTop50)}
                className="mt-4 w-full py-2 border border-zinc-300 hover:border-zinc-500 bg-white hover:bg-zinc-100 rounded text-xs font-semibold text-zinc-800 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>{showTop50 ? 'Thu gọn bảng xếp hạng' : 'Xem thêm bảng xếp hạng top 50'}</span>
                {showTop50 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            {/* CỘT 2: XẾP HẠNG NỮ */}
            <div className="border border-zinc-300 bg-zinc-50/70 p-5 rounded flex flex-col">
              <div className="text-center mb-6">
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center justify-center gap-2">
                  <Trophy className="w-4 h-4 text-zinc-700" />
                  <span>XẾP HẠNG NỮ</span>
                  <span className="text-xs text-zinc-500 font-normal">({activeDistance})</span>
                </h3>
              </div>

              {/* Podium Visual (2 - 1 - 3) */}
              <div className="grid grid-cols-3 gap-2 items-end mb-8 pt-4">
                
                {/* Step 2 (Left) */}
                {womenPodium2 ? (
                  <div
                    onClick={() => onSelectRunner(womenPodium2)}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full border-2 border-zinc-400 bg-white flex items-center justify-center relative mb-2 shadow-xs group-hover:border-zinc-800 transition-colors">
                      <User className="w-7 h-7 text-zinc-400" />
                      <span className="absolute -top-1.5 -right-1.5 bg-zinc-800 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        2
                      </span>
                    </div>
                    <div className="text-xs font-bold text-zinc-900 text-center truncate max-w-full">
                      {womenPodium2.name}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-600 bg-white border border-zinc-300 px-1.5 py-0.5 rounded mt-1">
                      {womenPodium2.finishTime}
                    </div>
                    <div className="w-full h-20 bg-zinc-200 border-2 border-zinc-300 border-b-0 rounded-t flex items-center justify-center mt-2">
                      <span className="text-3xl font-black font-mono text-zinc-400">2</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-20 bg-zinc-100 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>
                )}

                {/* Step 1 (Center) */}
                {womenPodium1 ? (
                  <div
                    onClick={() => onSelectRunner(womenPodium1)}
                    className="flex flex-col items-center cursor-pointer group -mt-4"
                  >
                    <div className="w-18 h-18 rounded-full border-2 border-zinc-900 bg-white flex items-center justify-center relative mb-2 shadow-sm group-hover:scale-105 transition-transform">
                      <User className="w-9 h-9 text-zinc-800" />
                      <div className="absolute -top-2 bg-zinc-900 text-white font-mono text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1 border border-zinc-700">
                        <Trophy className="w-3 h-3 text-amber-400" />
                        <span>1</span>
                      </div>
                    </div>
                    <div className="text-sm font-black text-zinc-900 text-center truncate max-w-full">
                      {womenPodium1.name}
                    </div>
                    <div className="font-mono text-xs font-bold text-zinc-900 bg-zinc-200 border border-zinc-400 px-2 py-0.5 rounded mt-1">
                      {womenPodium1.finishTime}
                    </div>
                    <div className="w-full h-28 bg-zinc-900 text-white border-2 border-zinc-900 border-b-0 rounded-t flex flex-col items-center justify-center mt-2 shadow-md">
                      <span className="text-4xl font-black font-mono">1</span>
                      <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">CHAMPION</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-28 bg-zinc-200 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>
                )}

                {/* Step 3 (Right) */}
                {womenPodium3 ? (
                  <div
                    onClick={() => onSelectRunner(womenPodium3)}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-300 bg-white flex items-center justify-center relative mb-2 shadow-xs group-hover:border-zinc-800 transition-colors">
                      <User className="w-6 h-6 text-zinc-400" />
                      <span className="absolute -top-1.5 -right-1.5 bg-zinc-700 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        3
                      </span>
                    </div>
                    <div className="text-xs font-bold text-zinc-900 text-center truncate max-w-full">
                      {womenPodium3.name}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-600 bg-white border border-zinc-300 px-1.5 py-0.5 rounded mt-1">
                      {womenPodium3.finishTime}
                    </div>
                    <div className="w-full h-16 bg-zinc-200 border-2 border-zinc-300 border-b-0 rounded-t flex items-center justify-center mt-2">
                      <span className="text-3xl font-black font-mono text-zinc-400">3</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-16 bg-zinc-100 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>
                )}

              </div>

              {/* List Ranks 4 to 10 Table */}
              <div className="space-y-1.5 border-t border-zinc-300 pt-3">
                {womenRanks4To10.map((runner) => (
                  <div
                    key={runner.bib}
                    onClick={() => onSelectRunner(runner)}
                    className="flex items-center justify-between p-2.5 bg-white border border-zinc-200 hover:border-zinc-500 rounded transition-colors cursor-pointer text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-zinc-100 border border-zinc-300 flex items-center justify-center font-mono font-bold text-[11px] text-zinc-700 shrink-0">
                        {runner.rank}
                      </span>
                      <div className="w-6 h-6 rounded-full bg-zinc-100 border border-zinc-300 flex items-center justify-center shrink-0">
                        <User className="w-3.5 h-3.5 text-zinc-500" />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900">{runner.name}</div>
                        <div className="text-[10px] font-mono text-zinc-500">BIB {runner.bib}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-[11px]">
                      <div className="text-zinc-900 font-bold">Finish: {runner.finishTime}</div>
                      <div className="text-zinc-500 text-[10px]">Pace: {runner.pace}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Expand / Collapse Top 50 */}
              <button
                type="button"
                onClick={() => setShowTop50(!showTop50)}
                className="mt-4 w-full py-2 border border-zinc-300 hover:border-zinc-500 bg-white hover:bg-zinc-100 rounded text-xs font-semibold text-zinc-800 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>{showTop50 ? 'Thu gọn bảng xếp hạng' : 'Xem thêm bảng xếp hạng top 50'}</span>
                {showTop50 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
