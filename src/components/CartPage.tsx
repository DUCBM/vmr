import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, CheckCircle2, Clock, Trash2, Plus, Minus, Tag, Check, 
  QrCode, ShieldCheck, CreditCard, ShoppingBag, Award, Camera, 
  Shirt, Package, Sparkles, AlertCircle, Download, ExternalLink, RefreshCw, Loader2
} from 'lucide-react';
import { RegisteredBibItem, UnpaidBibItem, CartItem, AddonItem } from '../types';
import { api } from '../services/api';

interface CartPageProps {
  onBackToHome: () => void;
  registeredBibs: RegisteredBibItem[];
  unpaidBibs: UnpaidBibItem[];
  cartItems: CartItem[];
  onRemoveUnpaidBib: (id: string) => void;
  onRemoveCartItem: (id: string) => void;
  onUpdateCartQuantity: (id: string, delta: number) => void;
  onAddAddon: (addon: AddonItem) => void;
  onCheckoutSuccess: (paidBibs: UnpaidBibItem[], paidItems: CartItem[]) => void;
  onOpenRegister?: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  onBackToHome,
  registeredBibs,
  unpaidBibs,
  cartItems,
  onRemoveUnpaidBib,
  onRemoveCartItem,
  onUpdateCartQuantity,
  onAddAddon,
  onCheckoutSuccess,
  onOpenRegister,
}) => {
  const [addons, setAddons] = useState<AddonItem[]>([]);

  useEffect(() => {
    let isMounted = true;
    api.pricing.getAddons().then((res) => {
      if (isMounted && res.success) {
        setAddons(res.data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Voucher state
  const [voucherCode, setVoucherCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'vietqr' | 'vnpay' | 'card'>('vietqr');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [selectedQrBib, setSelectedQrBib] = useState<RegisteredBibItem | null>(null);
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [lastOrderId, setLastOrderId] = useState('');

  // Calculate totals for items needing payment (Unpaid BIBs with attached add-ons + any legacy Merch Cart Items)
  const ticketsSubtotal = unpaidBibs.reduce((sum, b) => sum + b.price, 0);
  const vipBibsSubtotal = unpaidBibs.reduce((sum, b) => sum + (b.vipBibPrice || 0), 0);
  const hotelsSubtotal = unpaidBibs.reduce((sum, b) => sum + (b.hotelPrice || 0), 0);
  const shuttleSubtotal = unpaidBibs.reduce(
    (sum, b) => sum + (b.shuttleBusPrice || ((b.shuttleBusQty || 0) * 250000)),
    0
  );
  const attachedMerchSubtotal = unpaidBibs.reduce(
    (sum, b) =>
      sum +
      (b.merchItems?.reduce((mSum, m) => mSum + (m.totalPrice || m.unitPrice * m.qty), 0) || 0),
    0
  );

  const unpaidBibsTotal = unpaidBibs.reduce(
    (sum, b) =>
      sum +
      (b.totalAmount ||
        b.price +
          (b.vipBibPrice || 0) +
          (b.hotelPrice || 0) +
          (b.shuttleBusPrice || ((b.shuttleBusQty || 0) * 250000)) +
          (b.merchItems?.reduce((mSum, m) => mSum + (m.totalPrice || m.unitPrice * m.qty), 0) || 0)),
    0
  );
  const cartItemsTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalBeforeDiscount = unpaidBibsTotal + cartItemsTotal;
  const finalTotalToPay = Math.max(0, totalBeforeDiscount - discountAmount);

  const hasItemsToPay = unpaidBibs.length > 0 || cartItems.length > 0;

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const code = voucherCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'VM2026' || code === 'RUNNER10') {
      const discount = Math.round(totalBeforeDiscount * 0.1);
      setDiscountAmount(discount);
      setAppliedVoucher(`${code} (-10%)`);
    } else if (code === 'EARLYBIRD' || code === 'VM50K') {
      const discount = Math.min(50000, totalBeforeDiscount);
      setDiscountAmount(discount);
      setAppliedVoucher(`${code} (-50.000 đ)`);
    } else {
      alert('Mã ưu đãi không hợp lệ. Hãy thử: VM2026 hoặc EARLYBIRD');
    }
  };

  const handleConfirmPayment = async () => {
    if (!hasItemsToPay) return;
    setIsProcessingPayment(true);
    
    try {
      // 1. Pay and issue bib numbers via api
      if (unpaidBibs.length > 0) {
        const bibIds = unpaidBibs.map((b) => b.id);
        await api.registrations.payBibs(bibIds);
      }

      // 2. Checkout cart items via api
      const checkoutRes = await api.cart.checkout({
        total: finalTotalToPay,
        paymentMethod,
        itemsCount: cartItems.length,
      });

      setLastOrderId(checkoutRes.data.orderId);
      setShowPaymentSuccess(true);
      onCheckoutSuccess(unpaidBibs, cartItems);
    } catch {
      alert('Đã xảy ra sự cố khi xử lý thanh toán. Vui lòng thử lại.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 font-sans pb-16">
      {/* Top Breadcrumb & Bar */}
      <div className="bg-zinc-950 text-white border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 rounded text-xs font-mono font-bold transition-colors cursor-pointer text-zinc-200 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại giải đấu</span>
            </button>
            <div className="h-4 w-px bg-zinc-800 hidden sm:block" />
            <div>
              <div className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-white">
                TRANG GIỎ HÀNG & QUẢN LÝ VÉ // VNEXPRESS MARATHON
              </div>
              <div className="text-[10px] text-zinc-400 font-mono hidden sm:block">
                Hệ thống theo dõi BIB đã xác nhận, đơn đặt chỗ chờ thanh toán và phụ kiện giải
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="hidden md:inline text-zinc-400 text-[11px]">
              Tổng cần thanh toán:
            </span>
            <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded font-bold text-amber-400">
              {finalTotalToPay.toLocaleString('vi-VN')} đ
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Banner Announcement */}
        <div className="bg-white border-2 border-zinc-900 rounded p-4 mb-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-zinc-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
              VM
            </div>
            <div>
              <div className="font-bold text-zinc-950 text-sm">
                VnExpress Marathon Nha Trang 2026 • Ngày thi đấu: 12/12/2026
              </div>
              <div className="text-zinc-600 text-[11px] mt-0.5">
                Vui lòng hoàn tất thanh toán các BIB đang giữ chỗ trước khi hết thời gian quy định để bảo đảm số BIB.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenRegister && (
              <button
                onClick={onOpenRegister}
                className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded font-bold text-zinc-800 transition-colors cursor-pointer"
              >
                + Đăng ký thêm BIB khác
              </button>
            )}
          </div>
        </div>

        {/* Layout Grid: Left Content (3 Sections) + Right Sticky Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT 8 COLS: The 3 Main Sections */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* ========================================================= */}
            {/* PHẦN 1: BIB ĐÃ ĐĂNG KÝ (ĐÃ THANH TOÁN / ĐÃ XÁC NHẬN) */}
            {/* ========================================================= */}
            <div className="bg-white border-2 border-zinc-900 rounded shadow-sm overflow-hidden">
              <div className="bg-zinc-950 text-white px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <h2 className="font-mono text-xs font-black uppercase tracking-wider text-white">
                    1. BIB ĐÃ ĐĂNG KÝ ({registeredBibs.length})
                  </h2>
                </div>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-700 px-2 py-0.5 rounded font-bold">
                  ĐÃ XÁC NHẬN & HỢP LỆ
                </span>
              </div>

              <div className="p-4 space-y-3">
                {registeredBibs.length === 0 ? (
                  <div className="py-8 text-center font-mono text-xs text-zinc-500 space-y-2">
                    <p>Chưa có BIB nào được hoàn tất thanh toán.</p>
                    <p className="text-[11px] text-zinc-400">
                      Khi bạn thanh toán các BIB ở danh sách bên dưới, vé sẽ xuất hiện tại đây.
                    </p>
                  </div>
                ) : (
                  registeredBibs.map((bib) => (
                    <div
                      key={bib.id}
                      className="border border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50/70 rounded p-3.5 transition-colors font-mono relative flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        {/* BIB Big Badge */}
                        <div className="bg-zinc-950 text-white border border-zinc-800 p-2 rounded text-center min-w-[70px] shrink-0">
                          <span className="text-[9px] text-zinc-400 uppercase block font-mono">BIB CHÍNH THỨC</span>
                          <span className="text-base font-black text-amber-400 tracking-wider">
                            #{bib.bibNumber}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-zinc-900 text-white font-bold text-xs rounded">
                              {bib.distance}
                            </span>
                            <span className="font-bold text-sm text-zinc-950">
                              {bib.runnerName}
                            </span>
                          </div>

                          <div className="text-xs text-zinc-600 mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px]">
                            <span>Giải: <strong>{bib.raceName}</strong></span>
                            <span>•</span>
                            <span>Ngày chạy: <strong>{bib.raceDate}</strong></span>
                            <span>•</span>
                            <span>Size áo: <strong>{bib.shirtSize}</strong></span>
                          </div>

                          <div className="mt-1.5 text-[10px] text-emerald-800 flex items-center gap-1 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Đã thanh toán: {bib.pricePaid.toLocaleString('vi-VN')} đ • Mã QR: {bib.qrCode}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200">
                        <button
                          type="button"
                          onClick={() => setSelectedQrBib(bib)}
                          className="px-3 py-1.5 bg-zinc-900 hover:bg-black text-white rounded text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>QR Check-in</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* ========================================================= */}
            {/* PHẦN 2: BIB CHƯA THANH TOÁN (ĐANG GIỮ CHỖ / CHỜ THANH TOÁN) */}
            {/* ========================================================= */}
            <div className="bg-white border-2 border-zinc-900 rounded shadow-sm overflow-hidden">
              <div className="bg-zinc-950 text-white px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <h2 className="font-mono text-xs font-black uppercase tracking-wider text-white">
                    2. BIB CHƯA THANH TOÁN ({unpaidBibs.length})
                  </h2>
                </div>
                <span className="text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  ĐANG GIỮ CHỖ
                </span>
              </div>

              <div className="p-4 space-y-3">
                {unpaidBibs.length === 0 ? (
                  <div className="py-8 text-center font-mono text-xs text-zinc-500 space-y-2">
                    <p>Không có BIB nào đang chờ thanh toán.</p>
                    {onOpenRegister && (
                      <button
                        onClick={onOpenRegister}
                        className="px-4 py-1.5 bg-zinc-900 text-white rounded text-xs font-bold hover:bg-black transition-colors cursor-pointer"
                      >
                        Đăng ký BIB mới ngay →
                      </button>
                    )}
                  </div>
                ) : (
                  unpaidBibs.map((bib) => (
                    <div
                      key={bib.id}
                      className="border-2 border-zinc-900 bg-white rounded-lg p-4 font-mono relative transition-colors shadow-xs space-y-3"
                    >
                      {/* Header Row: Distance, Runner Name, Category, Gender, Shirt */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-zinc-200 pb-3">
                        <div className="flex items-start gap-3">
                          <div className="bg-zinc-950 text-white px-2.5 py-1.5 rounded text-center shrink-0 font-bold min-w-[64px]">
                            <span className="text-[9px] uppercase tracking-wider block text-zinc-400">CỰ LY</span>
                            <span className="text-sm font-black">{bib.distance}</span>
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-black text-sm text-zinc-950">
                                {bib.runnerName}
                              </span>
                              <span className="text-[10px] px-2 py-0.5 bg-zinc-100 border border-zinc-300 text-zinc-800 rounded font-bold">
                                {bib.category === 'group' ? 'Nhóm CLB' : bib.category === 'fpt' ? 'FPT' : bib.category === 'kun' ? 'Kun Kids' : 'Cá nhân'}
                              </span>
                              {bib.gender && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-zinc-200 rounded text-zinc-800 font-bold">
                                  {bib.gender === 'M' ? 'NAM' : 'NỮ'}
                                </span>
                              )}
                              {bib.bibName && (
                                <span className="text-[10px] px-2 py-0.5 bg-zinc-100 border border-zinc-300 rounded text-zinc-900 font-bold">
                                  Tên in BIB: {bib.bibName}
                                </span>
                              )}
                            </div>

                            <div className="text-xs text-zinc-600 mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                              <span>Áo thi đấu: <strong>{bib.shirtSize}</strong> {bib.shirtType === 'singlet' ? '(Singlet)' : '(T-Shirt)'}</span>
                              {bib.finisherShirtSize && (
                                <>
                                  <span>•</span>
                                  <span>Áo Finisher: <strong>{bib.finisherShirtSize}</strong></span>
                                </>
                              )}
                              <span>•</span>
                              <span className="text-zinc-700 font-bold flex items-center gap-1">
                                <Clock className="w-3 h-3 text-zinc-500" />
                                Thời hạn giữ chỗ: {bib.expiresAt}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Package Total & Remove Button */}
                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0">
                          <div className="text-left sm:text-right">
                            <span className="text-[9px] text-zinc-500 block uppercase font-bold">TỔNG GÓI BIB NÀY</span>
                            <span className="text-base font-black text-zinc-950">
                              {(bib.totalAmount || bib.price).toLocaleString('vi-VN')} đ
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveUnpaidBib(bib.id)}
                            className="px-2.5 py-1.5 border border-zinc-300 hover:border-red-600 hover:text-red-600 rounded text-xs transition-colors flex items-center gap-1 cursor-pointer text-zinc-600"
                            title="Hủy đặt chỗ BIB này"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Hủy</span>
                          </button>
                        </div>
                      </div>

                      {/* Attached Items Breakdown (Indented) */}
                      <div className="bg-zinc-50 border border-zinc-200 rounded p-3 text-xs space-y-1.5">
                        <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1 flex items-center gap-1.5">
                          <Package className="w-3.5 h-3.5 text-zinc-700" />
                          <span>Chi tiết gói quyền lợi & dịch vụ đính kèm VĐV:</span>
                        </div>

                        {/* 1. Base Ticket */}
                        <div className="flex items-center justify-between py-0.5 border-b border-zinc-200/70">
                          <span className="flex items-center gap-1.5 text-zinc-800">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-900" />
                            <span>Vé thi đấu cự ly {bib.distance} (Bao gồm Race-kit tiêu chuẩn & Chíp Timing AIMS)</span>
                          </span>
                          <span className="font-bold text-zinc-900 shrink-0">
                            {bib.price.toLocaleString('vi-VN')} đ
                          </span>
                        </div>

                        {/* 2. VIP Bib */}
                        {bib.selectedVipBib && (
                          <div className="flex items-center justify-between py-0.5 border-b border-zinc-200/70">
                            <span className="flex items-center gap-1.5 text-zinc-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                              <span>Số BIB VIP tự chọn: <strong>{bib.selectedVipBib}</strong></span>
                            </span>
                            <span className="font-bold text-zinc-900 shrink-0">
                              +{(bib.vipBibPrice || 0).toLocaleString('vi-VN')} đ
                            </span>
                          </div>
                        )}

                        {/* 3. Hotel */}
                        {bib.selectedHotelName && (
                          <div className="flex items-center justify-between py-0.5 border-b border-zinc-200/70">
                            <span className="flex items-center gap-1.5 text-zinc-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                              <span>Khách sạn liên kết: <strong>{bib.selectedHotelName}</strong></span>
                            </span>
                            <span className="font-bold text-zinc-900 shrink-0">
                              +{(bib.hotelPrice || 0).toLocaleString('vi-VN')} đ
                            </span>
                          </div>
                        )}

                        {/* 4. Shuttle bus */}
                        {bib.shuttleBusQty && bib.shuttleBusQty > 0 ? (
                          <div className="flex items-center justify-between py-0.5 border-b border-zinc-200/70">
                            <span className="flex items-center gap-1.5 text-zinc-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                              <span>Xe Shuttle Bus đưa đón xuất phát lúc 03:00 (x{bib.shuttleBusQty} vé)</span>
                            </span>
                            <span className="font-bold text-zinc-900 shrink-0">
                              +{(bib.shuttleBusPrice || (bib.shuttleBusQty * 250000)).toLocaleString('vi-VN')} đ
                            </span>
                          </div>
                        ) : null}

                        {/* 5. Merch items */}
                        {bib.merchItems && bib.merchItems.length > 0 && (
                          bib.merchItems.map((m) => (
                            <div key={m.id} className="flex items-center justify-between py-0.5 border-b border-zinc-200/70 last:border-b-0">
                              <span className="flex items-center gap-1.5 text-zinc-800">
                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                                <span>{m.name} (x{m.qty})</span>
                              </span>
                              <span className="font-bold text-zinc-900 shrink-0">
                                +{(m.totalPrice || (m.unitPrice * m.qty)).toLocaleString('vi-VN')} đ
                              </span>
                            </div>
                          ))
                        )}

                        {/* No extra addons notice */}
                        {!bib.selectedVipBib && !bib.selectedHotelName && (!bib.shuttleBusQty || bib.shuttleBusQty === 0) && (!bib.merchItems || bib.merchItems.length === 0) && (
                          <div className="text-[11px] text-zinc-400 italic py-0.5">
                            (Gói cơ bản tiêu chuẩn: chỉ gồm vé thi đấu và Race-kit chính thức)
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Lưu ý quy cách nhận Race-kit & Vật phẩm đính kèm */}
            <div className="p-4 bg-white border-2 border-zinc-900 rounded font-mono text-xs space-y-1.5">
              <div className="font-bold text-zinc-900 flex items-center gap-2 uppercase tracking-wider">
                <Package className="w-4 h-4 text-zinc-900" />
                <span>QUY ĐỊNH NHẬN RACE-KIT & VẬT PHẨM ĐÍNH KÈM:</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                Toàn bộ vật phẩm thi đấu (BIB, áo đấu, chip timing), phụ kiện mua kèm (mũ nón, cốc lưu niệm, áo khoác...) và các dịch vụ bổ trợ (khách sạn, shuttle bus) đều được hệ thống gắn định danh trực tiếp vào từng gói BIB của Vận động viên ở Bước 3. VĐV hoặc người được ủy quyền sẽ nhận trọn bộ vật phẩm tại gian hàng Expo bằng mã QR Check-in chính thức.
              </p>
            </div>

            {/* PHẦN 3: CHỈ HIỂN THỊ NẾU CÒN CÁC MẶT HÀNG RỜI CŨ TRONG GIỎ */}
            {cartItems.length > 0 && (
              <div className="bg-white border-2 border-zinc-900 rounded shadow-sm overflow-hidden">
                <div className="bg-zinc-950 text-white px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
                    <h2 className="font-mono text-xs font-black uppercase tracking-wider text-white">
                      3. DỊCH VỤ / PHỤ KIỆN BỔ SUNG ({cartItems.length})
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">
                    Đơn bổ sung
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="border border-zinc-300 bg-zinc-50/70 hover:bg-zinc-50 rounded p-3 transition-colors font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded border border-zinc-300 bg-white flex items-center justify-center text-zinc-800 font-bold shrink-0">
                          <Package className="w-5 h-5 text-zinc-700" />
                        </div>
                        <div>
                          <div className="font-bold text-xs text-zinc-900 leading-tight">
                            {item.title}
                          </div>
                          {item.subtitle && (
                            <div className="text-[10px] text-zinc-500 mt-0.5">
                              {item.subtitle}
                            </div>
                          )}
                          <div className="text-[11px] text-zinc-700 mt-1">
                            Đơn giá: <strong>{item.price.toLocaleString('vi-VN')} đ</strong>
                          </div>
                        </div>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200">
                        <div className="flex items-center border border-zinc-300 rounded bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQuantity(item.id, -1)}
                            className="px-2 py-1 hover:bg-zinc-100 text-zinc-600 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-zinc-900 min-w-[24px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQuantity(item.id, 1)}
                            className="px-2 py-1 hover:bg-zinc-100 text-zinc-600 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right min-w-[90px]">
                          <div className="font-bold text-xs text-zinc-900">
                            {(item.price * item.quantity).toLocaleString('vi-VN')} đ
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveCartItem(item.id)}
                          className="p-1.5 text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                          title="Xóa món này"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* RIGHT 4 COLS: STICKY CHECKOUT & PAYMENT SUMMARY */}
          <div className="lg:col-span-4 sticky top-16 space-y-4 font-mono">
            
            <div className="bg-white border-2 border-zinc-900 rounded p-4 shadow-sm space-y-4">
              <div className="border-b border-zinc-200 pb-2">
                <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-950 flex items-center justify-between">
                  <span>TỔNG KẾT THANH TOÁN</span>
                  <ShoppingBag className="w-4 h-4 text-zinc-700" />
                </h3>
              </div>

              {/* Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-zinc-700">
                  <span>Vé thi đấu ({unpaidBibs.length} BIB):</span>
                  <span className="font-bold text-zinc-900">{ticketsSubtotal.toLocaleString('vi-VN')} đ</span>
                </div>

                {vipBibsSubtotal > 0 && (
                  <div className="flex items-center justify-between text-zinc-700">
                    <span>Số BIB VIP / Tự chọn:</span>
                    <span className="font-bold text-zinc-900">+{vipBibsSubtotal.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                {(hotelsSubtotal + shuttleSubtotal) > 0 && (
                  <div className="flex items-center justify-between text-zinc-700">
                    <span>Khách sạn & Xe đưa đón:</span>
                    <span className="font-bold text-zinc-900">+{(hotelsSubtotal + shuttleSubtotal).toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                {attachedMerchSubtotal > 0 && (
                  <div className="flex items-center justify-between text-zinc-700">
                    <span>Vật phẩm lưu niệm đính kèm:</span>
                    <span className="font-bold text-zinc-900">+{attachedMerchSubtotal.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                {cartItems.length > 0 && (
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Mặt hàng khác ({cartItems.length}):</span>
                    <span className="font-bold text-zinc-900">{cartItemsTotal.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-zinc-900 font-bold">
                    <span>Ưu đãi ({appliedVoucher}):</span>
                    <span>-{discountAmount.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-zinc-600">
                  <span>Bảo hiểm giải đấu:</span>
                  <span className="text-zinc-500">Đã bao gồm</span>
                </div>

                <div className="pt-2 border-t border-zinc-200 flex items-center justify-between">
                  <span className="font-black text-xs text-zinc-900">TỔNG TIỀN PHẢI TRẢ:</span>
                  <span className="font-black text-base text-zinc-950">
                    {finalTotalToPay.toLocaleString('vi-VN')} VNĐ
                  </span>
                </div>
              </div>

              {/* Voucher Code Box */}
              <form onSubmit={handleApplyVoucher} className="pt-2 border-t border-zinc-200 flex gap-1.5">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="MÃ GIẢM GIÁ (VM2026)"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono uppercase focus:outline-none focus:border-zinc-900"
                  />
                  <Tag className="w-3 h-3 text-zinc-400 absolute right-2.5 top-2.5" />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-900 text-white text-xs font-bold rounded cursor-pointer shrink-0"
                >
                  Áp dụng
                </button>
              </form>
              {appliedVoucher && (
                <div className="text-[11px] text-emerald-700 flex items-center gap-1 font-bold">
                  <Check className="w-3 h-3" />
                  <span>Đã áp dụng mã: {appliedVoucher}</span>
                </div>
              )}

              {/* Payment Methods */}
              <div className="pt-2 border-t border-zinc-200 space-y-2">
                <label className="block text-[11px] font-bold text-zinc-700 uppercase">
                  PHƯƠNG THỨC THANH TOÁN:
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-center text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vietqr')}
                    className={`p-2 border rounded transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      paymentMethod === 'vietqr'
                        ? 'border-zinc-900 bg-zinc-900 text-white font-bold'
                        : 'border-zinc-300 bg-zinc-50 hover:bg-white text-zinc-800'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span className="text-[10px]">VietQR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vnpay')}
                    className={`p-2 border rounded transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      paymentMethod === 'vnpay'
                        ? 'border-zinc-900 bg-zinc-900 text-white font-bold'
                        : 'border-zinc-300 bg-zinc-50 hover:bg-white text-zinc-800'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span className="text-[10px]">VNPAY</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2 border rounded transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      paymentMethod === 'card'
                        ? 'border-zinc-900 bg-zinc-900 text-white font-bold'
                        : 'border-zinc-300 bg-zinc-50 hover:bg-white text-zinc-800'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px]">Visa/Master</span>
                  </button>
                </div>
              </div>

              {/* Payment QR Demonstration */}
              {paymentMethod === 'vietqr' && hasItemsToPay && (
                <div className="p-3 bg-zinc-50 border border-zinc-200 rounded text-center space-y-2">
                  <div className="w-28 h-28 bg-white border border-zinc-800 mx-auto p-1.5 flex flex-col items-center justify-center">
                    <QrCode className="w-16 h-16 text-zinc-900" />
                    <span className="text-[7px] text-zinc-500 font-bold uppercase mt-1">VIETQR MARATHON</span>
                  </div>
                  <div className="text-[10px] text-zinc-600 space-y-0.5">
                    <div>BẮC Á BANK • STK: <strong>0088.1900.2026</strong></div>
                    <div>CTCP DỊCH VỤ TRỰC TUYẾN FPT</div>
                  </div>
                </div>
              )}

              {/* Checkout Button */}
              <button
                type="button"
                onClick={handleConfirmPayment}
                disabled={!hasItemsToPay || isProcessingPayment}
                className={`w-full py-3 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                  hasItemsToPay && !isProcessingPayment
                    ? 'bg-zinc-900 hover:bg-black text-white'
                    : 'bg-zinc-200 text-zinc-400 border border-zinc-300 cursor-not-allowed'
                }`}
              >
                {isProcessingPayment ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Đang kết nối thanh toán...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Thanh toán ngay ({finalTotalToPay.toLocaleString('vi-VN')} đ)</span>
                  </>
                )}
              </button>
            </div>

            {/* Support guarantee badge */}
            <div className="border border-zinc-300 bg-white rounded p-3 text-[11px] text-zinc-600 space-y-1">
              <div className="font-bold text-zinc-900 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-800" />
                <span>BẢO ĐẢM TỪ BAN TỔ CHỨC:</span>
              </div>
              <p>Mã BIB và email xác nhận được tự động kích hoạt ngay khi ngân hàng báo có giao dịch thành công.</p>
              <div className="text-[10px] text-zinc-500">Hotline hỗ trợ VĐV 24/7: 0966.559.155</div>
            </div>

          </div>

        </div>

      </div>

      {/* MODAL: XEM MÃ QR NHẬN RACEKIT CHO BIB ĐÃ ĐĂNG KÝ */}
      {selectedQrBib && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-sans">
          <div className="bg-white border-2 border-zinc-900 rounded max-w-sm w-full p-5 shadow-2xl font-mono relative space-y-4">
            <div className="text-center space-y-1">
              <div className="inline-block px-2.5 py-0.5 bg-zinc-900 text-white text-[10px] font-bold uppercase rounded">
                THẺ CHECK-IN RACEKIT CHÍNH THỨC
              </div>
              <h4 className="text-base font-black text-zinc-950">
                {selectedQrBib.runnerName}
              </h4>
              <div className="text-xs text-zinc-600">
                BIB: <strong>#{selectedQrBib.bibNumber}</strong> • Cự ly: <strong>{selectedQrBib.distance}</strong>
              </div>
            </div>

            {/* QR Simulation */}
            <div className="w-48 h-48 border-2 border-zinc-900 bg-zinc-50 mx-auto p-3 flex flex-col items-center justify-center shadow-inner">
              <QrCode className="w-32 h-32 text-zinc-950" />
              <span className="text-[9px] text-zinc-600 font-bold mt-2">
                {selectedQrBib.qrCode}
              </span>
            </div>

            <div className="p-2.5 bg-emerald-50 border border-emerald-300 rounded text-center text-[11px] text-emerald-800 space-y-0.5">
              <div className="font-bold">Trạng thái: ĐÃ XÁC THỰC VÉ HỢP LỆ</div>
              <div>Xuất trình mã này tại quầy nhận Racekit (Quảng trường 2/4)</div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedQrBib(null)}
                className="w-full py-2 bg-zinc-900 hover:bg-black text-white text-xs font-bold uppercase rounded cursor-pointer transition-colors"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PAYMENT SUCCESS RECEIPT */}
      {showPaymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-sans">
          <div className="bg-white border-2 border-zinc-900 rounded max-w-md w-full p-6 shadow-2xl font-mono text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center mx-auto text-emerald-700">
              <Check className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-base font-black text-zinc-900 uppercase">
                XÁC THỰC THANH TOÁN THÀNH CÔNG!
              </h3>
              <p className="text-xs text-zinc-600 mt-1">
                Đơn hàng <strong>{lastOrderId}</strong> đã hoàn tất. Các BIB chưa thanh toán đã được chuyển chính thức sang mục <strong>"BIB đã đăng ký"</strong>.
              </p>
            </div>

            <div className="p-3 bg-zinc-50 border border-dashed border-zinc-400 rounded text-xs text-left space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-500">MÃ ĐƠN HÀNG:</span>
                <strong className="text-zinc-900">{lastOrderId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">TỔNG TIỀN:</span>
                <strong className="text-zinc-900">{finalTotalToPay.toLocaleString('vi-VN')} VNĐ</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">TRẠNG THÁI:</span>
                <span className="text-emerald-700 font-bold">ĐÃ KÍCH HOẠT BIB</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowPaymentSuccess(false);
              }}
              className="w-full py-2.5 bg-zinc-900 hover:bg-black text-white font-bold text-xs uppercase rounded transition-colors cursor-pointer"
            >
              Xem danh sách BIB đã đăng ký ngay
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
