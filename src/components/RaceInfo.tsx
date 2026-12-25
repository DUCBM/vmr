import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, FileCheck, ShieldAlert, CreditCard, Award, Image as ImageIcon } from 'lucide-react';
import { api } from '../services/api';
import { TimelineEvent } from '../types';
import { WireframePlaceholder } from './WireframePlaceholder';

export const RaceInfo: React.FC = () => {
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);

  useEffect(() => {
    let isMounted = true;
    api.timeline.getSchedule().then((res) => {
      if (isMounted && res.success) {
        setTimelineEvents(res.data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);
  const [activeTab, setActiveTab] = useState<
    'schedule' | 'rules' | 'bib' | 'registration-flow' | 'operations'
  >('schedule');

  const tabs = [
    { id: 'schedule', label: 'Địa điểm & Lịch trình' },
    { id: 'rules', label: 'Quy tắc điều lệ' },
    { id: 'bib', label: 'Thông tin BIB' },
    { id: 'registration-flow', label: 'Quy trình đăng ký' },
    { id: 'operations', label: 'Quy trình tổ chức' },
  ] as const;

  return (
    <section id="race-info" className="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">
              THÔNG TIN CUỘC ĐUA
            </h2>
            <p className="text-xs text-zinc-600 mt-0.5">
              Cẩm nang vận động viên chi tiết: Địa điểm, sơ đồ tập kết, lịch trình xuất phát và điều lệ giải
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-500">
            AIMS // IAAF REGULATIONS
          </div>
        </div>

        {/* Split Grid: Left Tabs Menu + Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Navigation Sidebar Tabs (3 of 12 cols) */}
          <div className="lg:col-span-3 border border-zinc-300 bg-zinc-50 rounded overflow-hidden">
            <div className="p-3 bg-zinc-900 text-white text-xs font-bold uppercase tracking-wider font-mono">
              MỤC LỤC THÔNG TIN
            </div>
            <div className="divide-y divide-zinc-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-4 py-3 text-xs transition-colors cursor-pointer flex items-center justify-between ${
                    activeTab === tab.id
                      ? 'bg-white font-bold text-zinc-950 border-l-4 border-l-black shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80 font-medium'
                  }`}
                >
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <span className="font-mono text-xs text-zinc-400">→</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Right Main Content Area (9 of 12 cols) */}
          <div className="lg:col-span-9 border border-zinc-300 bg-white p-6 rounded space-y-6">
            
            {activeTab === 'schedule' && (
              <>
                {/* 1. ĐỊA ĐIỂM TỔ CHỨC */}
                <div>
                  <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center gap-2 border-b border-zinc-200 pb-2 mb-3">
                    <MapPin className="w-4 h-4 text-zinc-800" />
                    <span>ĐỊA ĐIỂM TỔ CHỨC</span>
                  </h3>

                  <div className="space-y-1.5 text-xs text-zinc-700 leading-relaxed font-sans">
                    <p>
                      <strong className="text-zinc-900">Địa điểm:</strong> Quảng trường 2/4 & Khu đô thị ven biển TP. Nha Trang, tỉnh Khánh Hòa.
                    </p>
                    <p>
                      <strong className="text-zinc-900">Khu vực xuất phát & về đích:</strong> Quảng trường trung tâm, mặt đường rộng rãi, thoáng mát bên bờ biển.
                    </p>
                    <p>
                      <strong className="text-zinc-900">Địa hình:</strong> Đường nhựa bằng phẳng, chất lượng cao, một số đoạn dốc nhẹ khi lên cầu.
                    </p>
                    <p>
                      <strong className="text-zinc-900">Cung đường:</strong> Khép kín hoàn toàn, có lực lượng CSGT điều phối giao thông và hơn 800 tình nguyện viên hỗ trợ xuyên suốt.
                    </p>
                  </div>

                  {/* 5 Wireframe Thumbnails as in mockup */}
                  <div className="grid grid-cols-5 gap-2 sm:gap-3 mt-4">
                    {[
                      'Quảng trường 2/4',
                      'Đường Trần Phú',
                      'Cầu Trần Phú',
                      'Khu Expo Racekit',
                      'Khu vực Về Đích',
                    ].map((name, i) => (
                      <div key={i} className="border border-zinc-300 rounded overflow-hidden bg-zinc-50">
                        <div className="aspect-4/3 relative">
                          <WireframePlaceholder
                            className="w-full h-full"
                            showDiagonal={true}
                            icon={<ImageIcon className="w-4 h-4 text-zinc-400" />}
                          />
                        </div>
                        <div className="p-1 text-center font-mono text-[9px] text-zinc-600 truncate border-t border-zinc-200">
                          {name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. LỊCH TRÌNH SỰ KIỆN */}
                <div className="pt-4 border-t border-zinc-200">
                  <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center gap-2 border-b border-zinc-200 pb-2 mb-4">
                    <Clock className="w-4 h-4 text-zinc-800" />
                    <span>LỊCH TRÌNH SỰ KIỆN</span>
                  </h3>

                  {/* Timeline Cards */}
                  <div className="space-y-3">
                    {timelineEvents.map((event) => (
                      <div
                        key={event.id}
                        className="border border-zinc-200 bg-zinc-50 hover:bg-white hover:border-zinc-400 p-3.5 rounded transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded bg-zinc-200 border border-zinc-300 flex items-center justify-center text-zinc-700 shrink-0 font-mono font-bold text-xs">
                            {event.badgeType === 'racekit'
                              ? 'EXPO'
                              : event.badgeType === 'start'
                              ? 'START'
                              : event.badgeType === 'close'
                              ? 'COT'
                              : 'AWARD'}
                          </div>
                          <div>
                            <div className="font-mono text-[11px] text-zinc-500 font-semibold">
                              {event.time}
                            </div>
                            <div className="font-bold text-zinc-900 text-xs sm:text-sm mt-0.5">
                              {event.title}
                            </div>
                            <div className="text-[11px] text-zinc-600 mt-1">
                              {event.description}
                            </div>
                          </div>
                        </div>

                        <div className="sm:text-right font-mono text-[11px] text-zinc-600 border-t sm:border-t-0 pt-2 sm:pt-0 border-zinc-200 shrink-0">
                          <span className="inline-flex items-center gap-1 bg-white border border-zinc-300 px-2 py-1 rounded">
                            <MapPin className="w-3 h-3 text-zinc-500" />
                            <span>{event.location}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'rules' && (
              <div className="space-y-3 text-xs text-zinc-700 leading-relaxed">
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">
                  QUY TẮC & ĐIỀU LỆ THI ĐẤU
                </h3>
                <p>• Vận động viên tham gia cự ly 42KM phải từ 18 tuổi trở lên, cự ly 21KM từ 16 tuổi trở lên tính đến ngày thi đấu.</p>
                <p>• Bắt buộc đeo số BIB ở mặt trước thân áo, không gấp, không xé rời hoặc che chắn chip tính giờ.</p>
                <p>• Nghiêm cấm nhận trợ giúp từ phương tiện cơ giới hoặc tiếp tế ngoài các trạm tiếp tế chính thức của Ban Tổ chức.</p>
                <p>• Tuân thủ nghiêm ngặt thời gian cut-off (COT) từng trạm để đảm bảo công tác an toàn giao thông.</p>
              </div>
            )}

            {activeTab === 'bib' && (
              <div className="space-y-3 text-xs text-zinc-700 leading-relaxed">
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">
                  HƯỚNG DẪN NHẬN VÀ QUẢN LÝ BIB
                </h3>
                <p>• Xuất trình mã QR nhận BIB trong email xác nhận cùng CCCD/Hộ chiếu tại quầy phát racekit.</p>
                <p>• Trường hợp ủy quyền nhận hộ cần cung cấp giấy ủy quyền kèm bản sao CCCD của cả hai bên.</p>
                <p>• Kiểm tra chip tính giờ tại bàn kiểm tra kỹ thuật trước khi rời khu vực expo.</p>
              </div>
            )}

            {activeTab === 'registration-flow' && (
              <div className="space-y-3 text-xs text-zinc-700 leading-relaxed">
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">
                  QUY TRÌNH ĐĂNG KÝ VÉ THI ĐẤU
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                  {['1. Chọn cự ly', '2. Điền hồ sơ runner', '3. Thanh toán trực tuyến', '4. Nhận email xác nhận & QR'].map(
                    (step, i) => (
                      <div key={i} className="p-3 border border-zinc-300 bg-zinc-50 rounded text-center">
                        <div className="font-mono font-bold text-xs text-zinc-900">{step}</div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {activeTab === 'operations' && (
              <div className="space-y-3 text-xs text-zinc-700 leading-relaxed">
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">
                  QUY TRÌNH TỔ CHỨC VÀ AN TOÀN
                </h3>
                <p>• Lực lượng xe cấp cứu và nhân viên y tế bố trí dọc tuyến đường và tại các điểm nóng.</p>
                <p>• Khu vực gửi đồ mở cửa từ 01:30 sáng và đóng cửa lúc 10:30 sáng ngày thi đấu.</p>
                <p>• Trạm phục hồi cơ, ngâm chân đá lạnh và khu vực ẩm thực chào đón tất cả finisher.</p>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
