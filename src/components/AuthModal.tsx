import React, { useState } from 'react';
import { X, User, Mail, Lock, Phone, ShieldCheck, CheckCircle2, QrCode, LogOut, Trophy, Award, Calendar, ChevronRight, Sparkles, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';
import { api } from '../services/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'profile'>('login');
  
  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  
  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regClub, setRegClub] = useState('');
  const [regDistance, setRegDistance] = useState<'42KM' | '21KM' | '10KM' | '5KM'>('42KM');
  const [regPassword, setRegPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80'
  );
  const [regSuccess, setRegSuccess] = useState(false);

  const AVATAR_OPTIONS = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
  ];

  const DEMO_PROFILES = [
    {
      id: 'user_runner_1',
      name: 'Nguyễn Hoàng Long',
      email: 'long.nguyen@runner.vn',
      bibNumber: '42089',
      distance: '42KM',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    },
    {
      id: 'user_runner_2',
      name: 'Trần Thu Hà',
      email: 'ha.tran@runner.vn',
      bibNumber: '21045',
      distance: '21KM',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    },
    {
      id: 'user_runner_3',
      name: 'Lê Quốc Tuấn',
      email: 'tuan.le@fpt.com',
      bibNumber: '10112',
      distance: '10KM',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    },
  ];

  if (!isOpen) return null;

  // Handle standard login via API service layer
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      setAuthError('Vui lòng nhập email hoặc số điện thoại');
      return;
    }
    setAuthError('');
    setIsSubmitting(true);

    try {
      const res = await api.auth.login(loginIdentifier, loginPassword);
      if (res.success && res.data) {
        onLogin(res.data);
        onClose();
      }
    } catch {
      setAuthError('Không thể đăng nhập. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick 1-click login for reviewer testing
  const handleQuickLogin = async (profileData: { email: string; name?: string }) => {
    setIsSubmitting(true);
    try {
      const res = await api.auth.login(profileData.email);
      if (res.success && res.data) {
        onLogin(res.data);
        onClose();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle register via API service layer
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) {
      setAuthError('Vui lòng điền đủ họ tên và email');
      return;
    }
    setAuthError('');
    setIsSubmitting(true);

    try {
      const res = await api.auth.register({
        name: regName.trim(),
        email: regEmail.trim(),
        phone: regPhone.trim(),
        club: regClub.trim() || 'Tự do',
        distance: regDistance,
        avatar: selectedAvatar,
      });

      if (res.success && res.data) {
        onLogin(res.data);
        setRegSuccess(true);
        setTimeout(() => {
          setRegSuccess(false);
          onClose();
        }, 1200);
      }
    } catch {
      setAuthError('Đăng ký không thành công. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs font-sans">
      <div className="bg-white border-2 border-zinc-900 rounded w-full max-w-md shadow-2xl overflow-hidden relative flex flex-col max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="bg-zinc-950 text-white px-4 py-3 flex items-center justify-between border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border border-zinc-700 bg-zinc-900 flex items-center justify-center font-mono text-[11px] font-bold">
              VM
            </div>
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-wider">
                {currentUser ? 'TÀI KHOẢN VẬN ĐỘNG VIÊN' : 'CỔNG VẬN ĐỘNG VIÊN // VNEXPRESS MARATHON'}
              </div>
              <div className="text-[10px] text-zinc-400 font-mono">
                {currentUser ? `Đang đăng nhập: ${currentUser.name}` : 'Hệ thống quản lý BIB & Đơn đăng ký'}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white border border-zinc-700 rounded hover:border-zinc-500 transition-colors cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* If user is ALREADY LOGGED IN: Show Profile & Registration Status */}
        {currentUser ? (
          <div className="p-5 overflow-y-auto space-y-4">
            {/* Profile Card */}
            <div className="border border-zinc-300 bg-zinc-50 rounded p-4 relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-full bg-zinc-900 text-white font-mono font-black text-base flex items-center justify-center border-2 border-zinc-700 overflow-hidden shadow-xs">
                      {currentUser.avatar ? (
                        <img
                          src={currentUser.avatar}
                          alt={currentUser.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        currentUser.name.slice(0, 2).toUpperCase()
                      )}
                    </div>
                    {/* Chấm xanh trạng thái đã đăng nhập */}
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>
                  <div>
                    <h3 className="font-mono font-bold text-sm text-zinc-900 leading-tight">
                      {currentUser.name}
                    </h3>
                    <div className="text-xs text-zinc-600 flex items-center gap-2 mt-0.5">
                      <span>{currentUser.email}</span>
                      <span>•</span>
                      <span>{currentUser.phone}</span>
                    </div>
                    {currentUser.club && (
                      <div className="text-[11px] font-mono text-zinc-500 mt-0.5">
                        CLB: <strong>{currentUser.club}</strong>
                      </div>
                    )}
                  </div>
                </div>

                <span className="px-2 py-0.5 bg-zinc-900 text-white font-mono text-[10px] font-bold uppercase rounded">
                  Hạng {currentUser.tier}
                </span>
              </div>

              {/* Race Registration Status */}
              <div className="mt-4 pt-3 border-t border-zinc-200 grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-white border border-zinc-200 p-2 rounded">
                  <span className="text-[10px] text-zinc-500 uppercase block">Số BIB chính thức</span>
                  <strong className="text-base text-zinc-900">
                    {currentUser.bibNumber ? `#${currentUser.bibNumber}` : 'Đang xếp BIB'}
                  </strong>
                </div>
                <div className="bg-white border border-zinc-200 p-2 rounded">
                  <span className="text-[10px] text-zinc-500 uppercase block">Cự ly đăng ký</span>
                  <strong className="text-base text-zinc-900">
                    {currentUser.distance || '42KM Full'}
                  </strong>
                </div>
              </div>

              {/* Checkin QR Code simulation */}
              <div className="mt-3 p-3 bg-white border border-dashed border-zinc-400 rounded flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-mono font-bold text-zinc-900 flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5 text-zinc-700" />
                    MÃ CHECK-IN NHẬN RACEKIT
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">
                    {currentUser.qrCode || `VMNT-2026-${currentUser.id}`}
                  </div>
                </div>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded font-mono text-[10px] font-bold">
                  HỢP LỆ
                </span>
              </div>
            </div>

            {/* Participation Stats */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
              <div className="p-2 border border-zinc-200 rounded bg-zinc-50">
                <div className="text-lg font-black text-zinc-900">{currentUser.completedRaces || 4}</div>
                <div className="text-[10px] text-zinc-500">Giải đã chạy</div>
              </div>
              <div className="p-2 border border-zinc-200 rounded bg-zinc-50">
                <div className="text-lg font-black text-zinc-900">3h42m</div>
                <div className="text-[10px] text-zinc-500">PR 42KM</div>
              </div>
              <div className="p-2 border border-zinc-200 rounded bg-zinc-50">
                <div className="text-lg font-black text-zinc-900">1.840</div>
                <div className="text-[10px] text-zinc-500">Điểm VM Point</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-between gap-2 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="px-4 py-2 border border-red-300 text-red-700 hover:bg-red-50 text-xs font-mono font-bold rounded flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Đăng xuất
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-mono font-bold uppercase rounded transition-colors cursor-pointer"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        ) : (
          /* NOT LOGGED IN: Tab Switcher (Đăng nhập / Đăng ký) */
          <div className="p-5 overflow-y-auto space-y-4">
            {/* Tabs */}
            <div className="grid grid-cols-2 border border-zinc-300 rounded bg-zinc-100 p-0.5 text-xs font-mono">
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className={`py-1.5 rounded font-bold transition-all cursor-pointer ${
                  activeTab === 'login'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                ĐĂNG NHẬP VĐV
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`py-1.5 rounded font-bold transition-all cursor-pointer ${
                  activeTab === 'register'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                TẠO TÀI KHOẢN MỚI
              </button>
            </div>

            {/* TAB 1: LOGIN */}
            {activeTab === 'login' && (
              <div className="space-y-4">
                <form onSubmit={handleLoginSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                      EMAIL / SỐ ĐIỆN THOẠI / SỐ BIB
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="VD: 0987654321 hoặc long.nguyen@runner.vn"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                      />
                      <User className="w-3.5 h-3.5 text-zinc-400 absolute right-3 top-2.5" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-mono font-bold text-zinc-700">
                        MẬT KHẨU
                      </label>
                      <button
                        type="button"
                        onClick={() => alert('Mã OTP khôi phục mật khẩu đã được gửi đến số điện thoại / email của bạn.')}
                        className="text-[11px] font-mono text-zinc-500 hover:underline cursor-pointer"
                      >
                        Quên mật khẩu?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                      />
                      <Lock className="w-3.5 h-3.5 text-zinc-400 absolute right-3 top-2.5" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    Đăng nhập tài khoản VĐV
                  </button>
                </form>

                {/* 1-Click Quick Demo Accounts (Essential for test drive) */}
                <div className="pt-3 border-t border-zinc-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                      HOẶC CHỌN NHANH TÀI KHOẢN MẪU (1-CLICK TEST):
                    </span>
                    <Sparkles className="w-3 h-3 text-amber-500" />
                  </div>
                  <div className="space-y-1.5">
                    {DEMO_PROFILES.map((profile) => (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => handleQuickLogin(profile)}
                        className="w-full text-left p-2 border border-zinc-200 hover:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-mono transition-colors flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <div className="relative shrink-0">
                            <div className="w-7 h-7 rounded-full bg-zinc-800 text-white flex items-center justify-center overflow-hidden border border-zinc-400">
                              {profile.avatar ? (
                                <img
                                  src={profile.avatar}
                                  alt={profile.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-[10px] font-bold">
                                  {profile.name.charAt(0)}
                                </span>
                              )}
                            </div>
                            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
                          </div>
                          <div className="truncate">
                            <span className="font-bold text-zinc-900 group-hover:text-black">
                              {profile.name}
                            </span>
                            <span className="text-zinc-500 text-[11px] ml-2">
                              (BIB #{profile.bibNumber} • {profile.distance})
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 bg-zinc-900 text-white rounded uppercase font-bold shrink-0">
                          Vào ngay →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: REGISTER */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                {regSuccess ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-300 rounded text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                    <div className="font-mono font-bold text-xs text-emerald-800 uppercase">
                      ĐĂNG KÝ THÀNH CÔNG!
                    </div>
                    <div className="text-[11px] text-emerald-700">
                      Hệ thống đang đồng bộ hồ sơ VĐV...
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Avatar Selection */}
                    <div>
                      <label className="block text-[11px] font-mono font-bold text-zinc-700 mb-1.5 uppercase">
                        CHỌN ẢNH ĐẠI DIỆN VẬN ĐỘNG VIÊN
                      </label>
                      <div className="flex items-center gap-3">
                        {AVATAR_OPTIONS.map((imgUrl, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedAvatar(imgUrl)}
                            className={`relative p-0.5 rounded-full cursor-pointer transition-all ${
                              selectedAvatar === imgUrl
                                ? 'ring-2 ring-zinc-950 scale-105'
                                : 'opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgUrl}
                              alt={`Avatar ${idx + 1}`}
                              className="w-10 h-10 rounded-full object-cover border border-zinc-300"
                            />
                            {selectedAvatar === imgUrl && (
                              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                        HỌ VÀ TÊN VẬN ĐỘNG VIÊN *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="VD: Nguyễn Văn An"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                          EMAIL *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="runner@gmail.com"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                          SỐ ĐIỆN THOẠI *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="0912.345.678"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                          CÂU LẠC BỘ (NẾU CÓ)
                        </label>
                        <input
                          type="text"
                          placeholder="VD: SaiGon Runners"
                          value={regClub}
                          onChange={(e) => setRegClub(e.target.value)}
                          className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                          CỰ LY DỰ KIẾN
                        </label>
                        <select
                          value={regDistance}
                          onChange={(e) => setRegDistance(e.target.value as any)}
                          className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                        >
                          <option value="42KM">42KM - Full Marathon</option>
                          <option value="21KM">21KM - Half Marathon</option>
                          <option value="10KM">10KM</option>
                          <option value="5KM">5KM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-700 mb-1">
                        MẬT KHẨU *
                      </label>
                      <input
                        type="password"
                        required
                        placeholder="Tối thiểu 6 ký tự"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white"
                      />
                    </div>

                    <div className="text-[10px] text-zinc-500 font-mono">
                      Bằng việc tạo tài khoản, bạn đồng ý với Điều lệ thi đấu và Quy chế bảo vệ thông tin VĐV của VnExpress Marathon.
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
                    >
                      Hoàn tất đăng ký tài khoản VĐV
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
