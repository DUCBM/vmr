import React, { useState, useEffect } from 'react';
import { X, Check, Shield, User, Mail, Phone, Calendar, ShoppingBag, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { CartItem, PricingTier } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
  initialDistance?: string;
  onAddToCart?: (item: CartItem) => void;
  onRegistrationSuccess?: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  initialCategory = 'individual',
  initialDistance = '42KM',
  onAddToCart,
  onRegistrationSuccess,
}) => {
  const [distance, setDistance] = useState(initialDistance);
  const [category, setCategory] = useState(initialCategory);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Specific group / category states
  const [clubName, setClubName] = useState('');
  const [groupSize, setGroupSize] = useState('10-25');
  const [groupCode, setGroupCode] = useState('');
  const [fptId, setFptId] = useState('');
  const [childAge, setChildAge] = useState('8');

  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [registeredCode, setRegisteredCode] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    let isMounted = true;
    api.pricing.getTiers().then((res) => {
      if (isMounted && res.success) {
        setPricingTiers(res.data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setDistance(initialDistance);
    setCategory(initialCategory);
    setSubmitted(false);
    setFormError('');
  }, [initialDistance, initialCategory, isOpen]);

  if (!isOpen) return null;

  const currentTier = pricingTiers.find((p) => p.distance === distance) || pricingTiers[3] || {
    distance: '42KM',
    price: '990.000',
    priceNum: 990000,
  };

  const rawPrice = currentTier.priceNum || 990000;

  // Discount calculation
  let discountPercent = 0;
  if (category === 'group') discountPercent = 25;
  if (category === 'fpt') discountPercent = 20;

  const finalPrice = Math.round(rawPrice * (1 - discountPercent / 100));
  const finalPriceFormatted = finalPrice.toLocaleString('vi-VN');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Vui lòng nhập họ và tên vận động viên');
      return;
    }
    if (!phone.trim()) {
      setFormError('Vui lòng nhập số điện thoại');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    try {
      // Async dispatch to independent mock API service layer
      const res = await api.registrations.createUnpaidBib({
        runnerName: name.trim(),
        distance,
        category,
        price: finalPrice,
        shirtSize: 'L',
      });

      if (res.success) {
        setRegisteredCode(`VMNT-2026-${Math.floor(100000 + Math.random() * 900000)}`);
        setSubmitted(true);
        if (onRegistrationSuccess) {
          onRegistrationSuccess();
        }
      }
    } catch {
      setFormError('Đã có lỗi xảy ra khi tạo đăng ký. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddToCart = async () => {
    const item: CartItem = {
      id: `ticket_${distance}_${Date.now()}`,
      type: 'ticket',
      title: `Vé VnExpress Marathon Nha Trang 2026 - ${distance}`,
      subtitle: `Hạng: ${category === 'group' ? 'Nhóm CLB (-25%)' : category === 'fpt' ? 'FPT (-20%)' : 'Cá nhân Early Bird'}`,
      distance: distance,
      category: category,
      price: finalPrice,
      quantity: 1,
      runnerName: name || 'Vận động viên',
      shirtSize: 'L',
    };

    // Save to service layer
    await api.cart.addItem(item);

    if (onAddToCart) {
      onAddToCart(item);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="bg-white border-2 border-zinc-800 rounded max-w-lg w-full p-6 shadow-2xl relative overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-300 pb-3 mb-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              ĐĂNG KÝ THI ĐẤU TRỰC TUYẾN
            </span>
            <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900 font-mono">
              VNEXPRESS MARATHON NHA TRANG 2026
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full border-2 border-zinc-900 bg-zinc-100 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 text-zinc-900" />
            </div>
            <h4 className="text-base font-bold text-zinc-900 uppercase font-mono">
              ĐĂNG KÝ THÀNH CÔNG!
            </h4>
            <p className="text-xs text-zinc-600 max-w-xs mx-auto">
              Hệ thống đã ghi nhận phiếu đăng ký cự ly <strong>{distance}</strong> cho VĐV <strong>{name}</strong>. BIB đang ở trạng thái giữ chỗ trong Giỏ hàng.
            </p>
            <div className="p-3 bg-zinc-100 border border-dashed border-zinc-400 rounded text-xs font-mono text-zinc-700">
              MÃ ĐĂNG KÝ: #{registeredCode}
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer font-mono"
              >
                Xong
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Category selection */}
            <div>
              <label className="block text-zinc-700 font-semibold mb-1.5 uppercase font-mono text-[11px]">
                Hình thức tham gia:
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'individual', label: 'Cá nhân' },
                  { id: 'group', label: 'Nhóm (-25%)' },
                  { id: 'kun', label: 'KUN Kid' },
                  { id: 'fpt', label: 'FPT (-20%)' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`py-1.5 px-1 border rounded text-[11px] font-mono transition-colors text-center cursor-pointer ${
                      category === cat.id
                        ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                        : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance selection */}
            <div>
              <label className="block text-zinc-700 font-semibold mb-1.5 uppercase font-mono text-[11px]">
                Cự ly thi đấu:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['42KM', '21KM', '10KM', '5KM'].map((dist) => (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => setDistance(dist)}
                    className={`py-2 border rounded font-mono text-xs transition-colors cursor-pointer ${
                      distance === dist
                        ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                        : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    {dist}
                  </button>
                ))}
              </div>
            </div>

            {/* Runner Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-zinc-700 font-medium mb-1">
                  Họ và tên VĐV *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="NGUYỄN VĂN A"
                    className="w-full pl-9 pr-3 py-2 border border-zinc-300 rounded font-mono text-xs uppercase focus:border-zinc-900 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Số điện thoại *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912 345 678"
                      className="w-full pl-9 pr-3 py-2 border border-zinc-300 rounded font-mono text-xs focus:border-zinc-900 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Email nhận vé *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="runner@email.com"
                      className="w-full pl-9 pr-3 py-2 border border-zinc-300 rounded font-mono text-xs focus:border-zinc-900 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {formError && (
              <div className="p-2 bg-red-50 border border-red-200 text-red-700 text-xs rounded font-mono">
                {formError}
              </div>
            )}

            {/* Price Preview */}
            <div className="p-3 bg-zinc-100 border border-zinc-200 rounded flex items-center justify-between font-mono">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block">Giá thanh toán:</span>
                <span className="text-base font-bold text-zinc-900">{finalPriceFormatted} VNĐ</span>
              </div>
              {discountPercent > 0 && (
                <span className="text-[11px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">
                  ĐÃ GIẢM {discountPercent}%
                </span>
              )}
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex items-center gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Đang xử lý...</span>
                  </>
                ) : (
                  <span>Tạo đăng ký giữ chỗ</span>
                )}
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className="px-4 py-2.5 border border-zinc-300 hover:border-zinc-800 bg-white hover:bg-zinc-50 text-zinc-800 rounded font-mono text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1.5"
                title="Thêm vào giỏ hàng"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Giỏ</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
