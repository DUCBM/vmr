import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Check, 
  ChevronRight, 
  User, 
  Mail, 
  Phone, 
  CreditCard, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Award, 
  ShoppingBag, 
  FileText, 
  Clock, 
  AlertCircle, 
  Sparkles, 
  Camera, 
  Package, 
  Shirt, 
  QrCode, 
  Info, 
  Copy, 
  CheckCircle2, 
  Loader2,
  Maximize2,
  RefreshCw,
  HelpCircle,
  Zap,
  Users,
  Search,
  Lock,
  Unlock,
  PlusCircle,
  Building,
  Heart,
  Baby,
  Key,
  Inbox,
  Send,
  ShieldAlert,
  CheckCircle,
  ExternalLink,
  Sliders,
  UserCheck,
  UserX,
  CheckSquare,
  FileSpreadsheet,
  Layers,
  AlertTriangle,
  Tag,
} from 'lucide-react';
import { api } from '../services/api';
import { 
  PricingTier, 
  AddonItem, 
  MarathonEventCity, 
  CartItem, 
  UnpaidBibItem, 
  AttachedMerchItem,
  RunningGroup,
  GroupDiscountTier,
  GroupMember,
  CorporateGiftCode,
  FptStaffVerification,
  KunKidsRegistration,
} from '../types';

interface BibRegistrationPageProps {
  raceSlug?: string; // from route e.g. 'nhatrang' from /nhatrang/register
  onBackToHome: () => void;
  onOpenCart: () => void;
  onAddToCart: (item: CartItem) => void;
  onRegistrationSuccess?: (newBib: UnpaidBibItem) => void;
  onSwitchRace: (newRaceSlug: string) => void;
}

export const BibRegistrationPage: React.FC<BibRegistrationPageProps> = ({
  raceSlug = 'nhatrang',
  onBackToHome,
  onOpenCart,
  onAddToCart,
  onRegistrationSuccess,
  onSwitchRace,
}) => {
  // Current active step: 1 (Distance & Category), 2 (Runner Info & Shirt), 3 (Addons), 4 (Waiver & Review), 5 (Hold Success Confirmation)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Wireframe Tech Annotation Inspection Mode
  const [showWireframeAnnotations, setShowWireframeAnnotations] = useState<boolean>(true);

  // Size chart modal/popover toggle
  const [showSizeChart, setShowSizeChart] = useState<boolean>(false);

  // Cart toast notification when adding bib and continuing to next runner
  const [savedToCartToast, setSavedToCartToast] = useState<string | null>(null);

  // Data from API Service Layer
  const [cities, setCities] = useState<MarathonEventCity[]>([]);
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>([]);
  const [availableAddons, setAvailableAddons] = useState<AddonItem[]>([]);
  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(true);

  // Form State: Step 1 (Distance & Category)
  const [selectedDistance, setSelectedDistance] = useState<string>('42KM');
  const [selectedCategory, setSelectedCategory] = useState<string>('individual'); // individual | group | fpt | kun
  const [groupClubName, setGroupClubName] = useState<string>('');
  const [fptEmployeeCode, setFptEmployeeCode] = useState<string>('');

  // Group Management States
  const [groups, setGroups] = useState<RunningGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<RunningGroup | null>(null);
  const [groupSearchQuery, setGroupSearchQuery] = useState<string>('');
  const [groupActiveTab, setGroupActiveTab] = useState<'search' | 'create'>('search');
  const [privateGroupModal, setPrivateGroupModal] = useState<RunningGroup | null>(null);
  const [groupPasscodeInput, setGroupPasscodeInput] = useState<string>('');
  const [groupPasscodeError, setGroupPasscodeError] = useState<string>('');

  // New Group Creation Form States
  const [newGroupName, setNewGroupName] = useState<string>('');
  const [newGroupLeader, setNewGroupLeader] = useState<string>('');
  const [newGroupPhone, setNewGroupPhone] = useState<string>('');
  const [newGroupTarget, setNewGroupTarget] = useState<number>(50);
  const [newGroupIsPrivate, setNewGroupIsPrivate] = useState<boolean>(true);
  const [newGroupPasscode, setNewGroupPasscode] = useState<string>('');
  const [isCreatingGroup, setIsCreatingGroup] = useState<boolean>(false);
  const [groupCreateSuccess, setGroupCreateSuccess] = useState<boolean>(false);

  // Leader Console (Quản trị danh sách & Chốt đơn tập trung của Đội trưởng)
  const [leaderConsoleGroup, setLeaderConsoleGroup] = useState<RunningGroup | null>(null);
  const [leaderConsolePasscode, setLeaderConsolePasscode] = useState<string>('');
  const [leaderConsoleError, setLeaderConsoleError] = useState<string>('');
  const [leaderConsoleAuthenticated, setLeaderConsoleAuthenticated] = useState<boolean>(false);
  const [leaderGroupMembers, setLeaderGroupMembers] = useState<GroupMember[]>([]);
  const [isLoadingMembers, setIsLoadingMembers] = useState<boolean>(false);
  const [leaderMemberSearch, setLeaderMemberSearch] = useState<string>('');
  const [leaderBulkCheckoutSuccess, setLeaderBulkCheckoutSuccess] = useState<boolean>(false);
  const [groupDiscountTiers, setGroupDiscountTiers] = useState<GroupDiscountTier[]>([]);

  // Corporate B2B (Mã Nhân viên / Mã Gift Code cá nhân Doanh nghiệp)
  const [corporateGiftCodeInput, setCorporateGiftCodeInput] = useState<string>('VCB-10829');
  const [corporateVerifiedData, setCorporateVerifiedData] = useState<CorporateGiftCode | null>(null);
  const [corporateError, setCorporateError] = useState<string>('');
  const [corporateIsChecking, setCorporateIsChecking] = useState<boolean>(false);

  // Runner Group Join State (Member added as pending)
  const [runnerJoinedAsPending, setRunnerJoinedAsPending] = useState<boolean>(false);

  // FPT Anti-cheat Verification States
  const [fptFullName, setFptFullName] = useState<string>('LÊ QUỐC TUẤN');
  const [fptPhone, setFptPhone] = useState<string>('0903.889.911');
  const [fptEmail, setFptEmail] = useState<string>('tuan.le@fpt.com');
  const [fptUnit, setFptUnit] = useState<string>('FSOFT');
  const [fptStaffCode, setFptStaffCode] = useState<string>('TUANLQ2');
  const [fptIsOtpSent, setFptIsOtpSent] = useState<boolean>(false);
  const [fptOtpCountdown, setFptOtpCountdown] = useState<number>(0);
  const [fptInputOtp, setFptInputOtp] = useState<string>('');
  const [fptVerifiedData, setFptVerifiedData] = useState<FptStaffVerification | null>(null);
  const [fptIsSubmitting, setFptIsSubmitting] = useState<boolean>(false);
  const [fptOtpError, setFptOtpError] = useState<string>('');
  const [fptSimulatedEmailModal, setFptSimulatedEmailModal] = useState<{
    show: boolean;
    otp: string;
    email: string;
    fullName?: string;
    staffCode: string;
    unit: string;
  } | null>(null);

  // Kun Kids Registration States (1KM - 0 VNĐ - Children 6-10 years)
  const [kunParentName, setKunParentName] = useState<string>('');
  const [kunParentPhone, setKunParentPhone] = useState<string>('');
  const [kunParentEmail, setKunParentEmail] = useState<string>('');
  const [kunParentIdCard, setKunParentIdCard] = useState<string>('');
  const [kunParentRelationship, setKunParentRelationship] = useState<string>('Mẹ');
  const [kunKidName, setKunKidName] = useState<string>('');
  const [kunKidDob, setKunKidDob] = useState<string>('2018-06-01');
  const [kunKidGender, setKunKidGender] = useState<'M' | 'F' | ''>('');
  const [kunKidShirtSize, setKunKidShirtSize] = useState<string>('');
  const [kunKidBibName, setKunKidBibName] = useState<string>('');

  // Form State: Step 2 (Runner Information & Sizing - Mặc định không chọn trước)
  const [runnerName, setRunnerName] = useState<string>('');
  const [gender, setGender] = useState<'M' | 'F' | ''>('');
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [dobDay, setDobDay] = useState<number>(0);
  const [dobMonth, setDobMonth] = useState<number>(0);
  const [dobYear, setDobYear] = useState<number>(0);
  const [idCardNumber, setIdCardNumber] = useState<string>('');
  const [nationality, setNationality] = useState<string>('Việt Nam');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [province, setProvince] = useState<string>('');
  const [occupation, setOccupation] = useState<string>('');
  
  // Running Specs & Customization
  const [bibCustomName, setBibCustomName] = useState<string>(''); // Name printed on BIB (max 16 chars as shown in screenshot)
  const [targetPace, setTargetPace] = useState<string>(''); // Sub 3:00, Sub 3:30, Sub 4:00, etc.
  const [targetHours, setTargetHours] = useState<string>('');
  const [targetMinutes, setTargetMinutes] = useState<string>('');
  const [runningClub, setRunningClub] = useState<string>('');
  const [shirtType, setShirtType] = useState<'tshirt' | 'singlet' | ''>(''); // T-Shirt vs Singlet (Singlet only for 21KM & 42KM)
  const [shirtSize, setShirtSize] = useState<string>(''); // 2XS to 2XL
  const [finisherShirtSize, setFinisherShirtSize] = useState<string>(''); // Unisex Finisher for 21KM & 42KM
  const [showFinisherSizeChart, setShowFinisherSizeChart] = useState<boolean>(false);

  // Emergency & Medical Info (Images 2, 3, 7)
  const [emergencyName, setEmergencyName] = useState<string>('');
  const [emergencyPhone, setEmergencyPhone] = useState<string>('');
  const [bloodType, setBloodType] = useState<string>('');
  const [hasChronicCondition, setHasChronicCondition] = useState<'no' | 'yes' | ''>('');
  const [medicalNotes, setMedicalNotes] = useState<string>('');

  // Logistics & Operations Survey for Organizer (Image 7)
  const [luggageDrop, setLuggageDrop] = useState<'no' | 'yes' | ''>('');
  const [racekitPickupTime, setRacekitPickupTime] = useState<'fri_pm' | 'sat_am' | 'sat_pm' | ''>('');

  // Step 3 Addons: BIB Số Đẹp & Phong Thủy (Image 6)
  const [bibSelectionMode, setBibSelectionMode] = useState<'random' | 'favorite' | 'vip'>('random');
  const [favoriteBibInput, setFavoriteBibInput] = useState<string>('');
  const [selectedVipBib, setSelectedVipBib] = useState<string>('');
  const [vipBibPrice, setVipBibPrice] = useState<number>(0);

  // Step 3 Addons: Khách sạn đối tác & Xe Bus Đưa Đón (Optional Upsell requested by user)
  const [selectedHotel, setSelectedHotel] = useState<string>('none');
  const [hotelRoomType, setHotelRoomType] = useState<string>('deluxe_double');
  const [hotelPrice, setHotelPrice] = useState<number>(0);
  const [shuttleBusQty, setShuttleBusQty] = useState<number>(0);

  // Step 3 Addons: Merchandise Lưu Niệm Độc Quyền (Optional Upsell requested by user: Mũ, Cốc, Áo gió...)
  const [merchQuantities, setMerchQuantities] = useState<{ [id: string]: number }>({
    merch_cap: 0,
    merch_mug: 0,
    merch_jacket: 0,
    merch_belt: 0,
    merch_photo_ai: 0,
    merch_medal_engrave: 0,
  });

  // Form State: Step 3 (Legacy general addons)
  const [selectedAddons, setSelectedAddons] = useState<{ [addonId: string]: number }>({
    addon_medal_engrave: 0,
    addon_ai_photo: 0,
  });

  // Form State: Step 4 (Waiver, VAT Invoice, Voucher & Payment Method - Images 3, 4, 8)
  const [waiverHealthAgreed, setWaiverHealthAgreed] = useState<boolean>(false);
  const [waiverTermsAgreed, setWaiverTermsAgreed] = useState<boolean>(true);
  const [waiverAccurateAgreed, setWaiverAccurateAgreed] = useState<boolean>(false);
  
  // VAT Electronic Invoice (Image 4)
  const [isVatInvoice, setIsVatInvoice] = useState<boolean>(false);
  const [vatTaxCode, setVatTaxCode] = useState<string>('');
  const [vatCompanyName, setVatCompanyName] = useState<string>('');
  const [vatAddress, setVatAddress] = useState<string>('');

  // Discount Voucher (Image 8)
  const [couponCodeInput, setCouponCodeInput] = useState<string>('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number; title: string } | null>(null);
  const [couponMsg, setCouponMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Payment Method Selection (Image 8)
  const [paymentMethod, setPaymentMethod] = useState<'napas_atm' | 'napas_card' | 'momo' | 'vietqr'>('vietqr');

  // Submission & Validation States
  const [validationErrors, setValidationErrors] = useState<{ [field: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [createdHoldBib, setCreatedHoldBib] = useState<UnpaidBibItem | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Countdown timer for Hold State (30 minutes)
  const [holdTimer, setHoldTimer] = useState<number>(1799); // 29m 59s

  // Load Initial Data strictly via API service
  useEffect(() => {
    let isMounted = true;
    Promise.all([
      api.events.getAll(),
      api.pricing.getTiers(),
      api.pricing.getAddons(),
      api.groups.getAll(),
      api.groups.getDiscountTiers(),
    ]).then(([eventsRes, pricingRes, addonsRes, groupsRes, tiersRes]) => {
      if (isMounted) {
        if (eventsRes.success) setCities(eventsRes.data);
        if (pricingRes.success) setPricingTiers(pricingRes.data);
        if (addonsRes.success) setAvailableAddons(addonsRes.data);
        if (groupsRes && groupsRes.success) setGroups(groupsRes.data);
        if (tiersRes && tiersRes.success) setGroupDiscountTiers(tiersRes.data);
        setIsLoadingInitial(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Sync hold timer countdown if in hold step 5
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (currentStep === 5) {
      interval = setInterval(() => {
        setHoldTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentStep]);

  // Find current race city details
  const currentCity = cities.find((c) => c.id === raceSlug) || {
    id: raceSlug || 'nhatrang',
    name: 'NHA TRANG',
    date: '23/08/2026',
    active: true,
    status: 'registering',
  };

  // Countdown for FPT OTP resend
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (fptOtpCountdown > 0) {
      timer = setInterval(() => {
        setFptOtpCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [fptOtpCountdown]);

  // Resolve Price and Discounts
  const isKun = selectedCategory === 'kun';
  const effectiveDistance = isKun ? '1KM' : selectedDistance;

  const tier = pricingTiers.find((p) => p.distance === effectiveDistance) || {
    distance: effectiveDistance,
    price: isKun ? '0 (MIỄN PHÍ)' : '990.000',
    priceNum: isKun ? 0 : 990000,
  };

  const basePrice = isKun ? 0 : (tier.priceNum || 990000);
  let discountRate = 0;
  if (selectedCategory === 'group') {
    discountRate = selectedGroup ? (selectedGroup.discountPercent || 0) / 100 : 0.10;
  }
  if (selectedCategory === 'fpt') {
    discountRate = 0.20; // 20% discount for verified FPT
  }
  if (selectedCategory === 'b2b') {
    discountRate = corporateVerifiedData ? corporateVerifiedData.discountPercent / 100 : 0.15;
  }
  if (isKun) {
    discountRate = 1.0; // 100% free (sponsored by Lof Kun)
  }

  const discountedTicketPrice = isKun ? 0 : Math.round(basePrice * (1 - discountRate));
  const discountAmount = isKun ? 0 : (basePrice - discountedTicketPrice);

  // Filter groups for search tab
  const filteredGroups = React.useMemo(() => {
    if (!groupSearchQuery.trim()) return groups;
    const q = groupSearchQuery.toLowerCase().trim();
    return groups.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.code.toLowerCase().includes(q) ||
        g.leaderName.toLowerCase().includes(q)
    );
  }, [groups, groupSearchQuery]);

  // Dynamic Age Group calculation relative to race day (2026) - Exactly like user screenshot 2
  const currentAgeGroup = React.useMemo(() => {
    if (!dobYear || dobYear === 0) return '';
    const age = 2026 - dobYear;
    if (age < 30) return 'Dưới 30 tuổi';
    if (age <= 39) return '31 - 39';
    if (age <= 49) return '40 - 49';
    if (age <= 59) return '50 - 59';
    return 'Từ 60 tuổi trở lên';
  }, [dobYear]);

  // Merchandise Catalog (Requested by user: Mũ nón, cốc, áo gió, phụ kiện đính kèm...)
  const MERCHANDISE_ITEMS = [
    {
      id: 'merch_cap',
      name: 'Mũ chạy bộ siêu nhẹ VM Pro Cap',
      desc: 'Vải dù tổ ong siêu thoáng khí, viền phản quang ban đêm, chống tia UV 50+',
      price: 180000,
      icon: '🧢',
      tag: 'HOT',
    },
    {
      id: 'merch_mug',
      name: 'Cốc giữ nhiệt Inox kỷ niệm giải đấu (500ml)',
      desc: 'Giữ nhiệt 12h, khắc laze logo giải & cung đường chạy Hải Phòng 2026',
      price: 150000,
      icon: '☕',
      tag: 'LƯU NIỆM',
    },
    {
      id: 'merch_jacket',
      name: 'Áo khoác gió Finisher Windbreaker',
      desc: 'Chống nước nhẹ, siêu nhẹ gấp gọn vào túi, phiên bản giới hạn VĐV',
      price: 450000,
      icon: '🎽',
      tag: 'LIMITED',
    },
    {
      id: 'merch_belt',
      name: 'Đai chạy bộ đeo BIB & Gel năng lượng',
      desc: 'Ngăn co giãn đựng smartphone 6.7 inch, 6 khe cắm gel dinh dưỡng',
      price: 120000,
      icon: '🏃',
      tag: 'TIỆN ÍCH',
    },
    {
      id: 'merch_photo_ai',
      name: 'Gói tải trọn bộ ảnh thi đấu AI chất lượng cao',
      desc: 'Tự động nhận diện khuôn mặt và số BIB không logo mờ, tải ảnh gốc',
      price: 99000,
      icon: '📸',
      tag: 'CÔNG NGHỆ',
    },
    {
      id: 'merch_medal_engrave',
      name: 'Khắc tên & Thành tích lên Huy chương Finisher',
      desc: 'Khắc kim loại trực tiếp bằng máy laze tại vạch đích ngay khi về đích',
      price: 80000,
      icon: '🏅',
      tag: 'VINH DANH',
    },
  ];

  // Official Hotels Catalog
  const OFFICIAL_HOTELS = [
    {
      id: 'hotel_muongthanh',
      name: 'Khách sạn Mường Thanh Grand Hải Phòng (4★)',
      distanceToStart: 'Cách Vạch Xuất phát 400m (Đi bộ 5 phút)',
      rating: '4.8 / 5 (380 đánh giá)',
      benefits: [
        'Bữa sáng phục vụ sớm từ 02:30 sáng ngày thi đấu',
        'Miễn phí Late Check-out đến 15:00 sau khi hoàn thành race',
        'Phòng tắm nóng lạnh áp lực cao hỗ trợ phục hồi cơ',
      ],
      rooms: [
        { type: 'deluxe_double', label: 'Phòng Deluxe 1 giường đôi lớn (2 người)', price: 1200000 },
        { type: 'twin_double', label: 'Phòng Superior 2 giường đơn (2 người)', price: 1300000 },
      ],
    },
    {
      id: 'hotel_novotel',
      name: 'Khách sạn Mercure Hải Phòng (5★)',
      distanceToStart: 'Cách Vạch Xuất phát 800m (Đi bộ 10 phút)',
      rating: '4.9 / 5 (520 đánh giá)',
      benefits: [
        'Xe điện đưa đón riêng ra Vạch Xuất phát lúc 03:00 sáng',
        'Bữa sáng buffet thể thao giàu carbohydrate',
        'Hồ bơi vô cực nước ấm xông hơi thư giãn sau chặng đua',
      ],
      rooms: [
        { type: 'suite_double', label: 'Phòng Executive Suite view thành phố (2 người)', price: 1850000 },
      ],
    },
  ];

  // Helper to determine starting digit based on distance (5Km: 5, 6Km/10Km: 6, 21Km: 8, 42Km: 9)
  const getDistanceBibPrefix = (dist: string): string => {
    if (dist === '5KM') return '5';
    if (dist === '10KM' || dist === '6KM') return '6';
    if (dist === '21KM') return '8';
    if (dist === '42KM') return '9';
    return '8';
  };

  const currentDistancePrefix = getDistanceBibPrefix(selectedDistance);

  // VIP & Beautiful BIB Numbers by Price Tier dynamically formatted by distance prefix (Image 6 & User requirement 2)
  const VIP_BIBS_BY_PRICE: { [price: number]: string[] } = React.useMemo(() => {
    const rawTemplates: { [price: number]: string[] } = {
      200000: ['8222', '8333', '8444', '4848', '5858', '2828', '3838'],
      250000: ['0008', '1118', '3338', '4448', '7778', '9998'],
      300000: ['8000', '8777', '8839', '1234', '2345', '3456', '8588'],
      350000: ['8339', '8779', '8599', '9866', '8880', '8882', '8884', '5558'],
      400000: ['7878', '9898', '8555', '8666', '9899', '8966', '8988', '7778', '9998'],
    };
    const res: { [price: number]: string[] } = {};
    for (const [price, bibs] of Object.entries(rawTemplates)) {
      res[Number(price)] = bibs.map((b) => `${currentDistancePrefix}${b}`);
    }
    return res;
  }, [currentDistancePrefix]);

  // Occupations list for searchable dropdown (Image 5)
  const OCCUPATIONS_LIST = [
    'Học sinh',
    'Sinh viên',
    'Giáo dục / Đào tạo',
    'Y tế / Chăm sóc sức khỏe',
    'Công nghệ thông tin / Phần mềm',
    'Tài chính / Ngân hàng / Bảo hiểm',
    'Bất động sản / Xây dựng',
    'Sản xuất / Kỹ thuật',
    'Thương mại / Xuất nhập khẩu',
    'Du lịch / Khách sạn / F&B',
    'Cơ quan Nhà nước / Tổ chức',
    'Truyền thông / Báo chí / Marketing',
    'Kinh doanh tự do',
    'Khác',
  ];

  // Calculate Addons and Upsell totals
  const legacyAddonsTotal = isKun ? 0 : Object.entries(selectedAddons).reduce((sum, [id, qty]) => {
    if (qty <= 0) return sum;
    const item = availableAddons.find((a) => a.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const merchTotal = isKun ? 0 : Object.entries(merchQuantities).reduce((sum, [id, qty]) => {
    if (qty <= 0) return sum;
    const item = MERCHANDISE_ITEMS.find((m) => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const hotelTotal = isKun ? 0 : hotelPrice;
  const shuttleTotal = isKun ? 0 : (shuttleBusQty * 250000);
  const bibExtraTotal = isKun ? 0 : (bibSelectionMode === 'vip' ? vipBibPrice : (bibSelectionMode === 'favorite' ? 150000 : 0));
  const couponDiscountAmount = appliedCoupon ? appliedCoupon.discount : 0;

  const totalOptionalServices = legacyAddonsTotal + merchTotal + hotelTotal + shuttleTotal + bibExtraTotal;
  const addonsTotal = totalOptionalServices;
  const finalTotalAmount = Math.max(0, discountedTicketPrice + totalOptionalServices - couponDiscountAmount);
  const usdAmount = (finalTotalAmount / 25000).toFixed(2);

  // Derive Corral zone automatically based on Target Pace and Distance
  const derivedCorral = React.useMemo(() => {
    if (isKun) return 'Corral Kun Kids (Xuất phát an toàn)';
    if (selectedDistance === '42KM') {
      if (targetPace.includes('3:00') || targetPace.includes('3:15') || targetPace.includes('3:30')) return 'Corral A (Sub 3:30)';
      if (targetPace.includes('3:45') || targetPace.includes('4:00')) return 'Corral B (Sub 4:00)';
      return 'Corral C (General)';
    }
    if (selectedDistance === '21KM') {
      if (targetPace.includes('1:45') || targetPace.includes('1:50')) return 'Corral A (Sub 1:50)';
      if (targetPace.includes('2:00')) return 'Corral B (Sub 2:00)';
      return 'Corral C (General)';
    }
    return 'Corral Chung';
  }, [isKun, selectedDistance, targetPace]);

  // Quick Autofill Demo Helper (Enables user to test the entire UI/UX instantly with 1-click)
  const handleQuickAutofill = () => {
    if (selectedCategory === 'kun') {
      setKunParentName('TRẦN THU HÀ');
      setKunParentPhone('0903.889.911');
      setKunParentEmail('ha.tran@runner.vn');
      setKunParentIdCard('079091008899');
      setKunParentRelationship('Mẹ');
      setKunKidName('NGUYỄN GIA BẢO');
      setKunKidDob('2018-05-12');
      setKunKidGender('M');
      setKunKidShirtSize('SIZE_8');
      setKunKidBibName('GIA BAO');
      setRunnerName('NGUYỄN GIA BẢO');
      setPhone('0903.889.911');
      setEmail('ha.tran@runner.vn');
      setWaiverHealthAgreed(true);
      setWaiverTermsAgreed(true);
      setWaiverAccurateAgreed(true);
      setValidationErrors({});
      return;
    }

    if (selectedCategory === 'fpt') {
      const demoFpt = {
        fullName: 'LÊ QUỐC TUẤN',
        phone: '0903.889.911',
        email: 'tuan.le@fpt.com',
        unit: 'FSOFT',
        staffCode: 'TUANLQ2',
        isVerified: true,
        verificationCode: 'FPT-STAFF-FSOFT-TUANLQ2',
      };
      setFptFullName(demoFpt.fullName);
      setFptPhone(demoFpt.phone);
      setFptEmail(demoFpt.email);
      setFptUnit(demoFpt.unit);
      setFptStaffCode(demoFpt.staffCode);
      setFptVerifiedData(demoFpt);
      setRunnerName(demoFpt.fullName);
      setEmail(demoFpt.email);
      setPhone(demoFpt.phone);
    } else if (selectedCategory === 'b2b') {
      const demoB2b = {
        code: 'VCB-10829',
        staffCode: 'VCB-10829',
        personalGiftCode: 'GIFT-VCB-8819A',
        employeeName: 'NGUYỄN VĂN TUẤN',
        department: 'Ban Công nghệ Thông tin (Hội sở VCB)',
        workEmail: 'tuan.nv@vietcombank.com.vn',
        phone: '0912.333.888',
        idCard: '001092004567',
        companyName: 'Ngân hàng TMCP Ngoại Thương Việt Nam (Vietcombank)',
        discountPercent: 100,
        totalSlots: 1000,
        usedSlots: 342,
        contractNumber: 'HD-B2B-VCB-2026/VM',
        contractCode: 'HD-B2B-VCB-2026/VM',
        isUnlimitedOrSponsored: true,
        sponsorNote: 'Vietcombank tài trợ 100% tiền vé cho CBNV (Quyết toán theo HĐ kinh tế)',
        expiryDate: '15/08/2026',
        isUsed: false,
      };
      setCorporateGiftCodeInput('VCB-10829');
      setCorporateVerifiedData(demoB2b);
      setRunnerName(demoB2b.employeeName);
      setEmail(demoB2b.workEmail);
      setPhone(demoB2b.phone);
      setIdCardNumber(demoB2b.idCard);
      setRunningClub(demoB2b.companyName);
    } else {
      setRunnerName('NGUYỄN HOÀNG LONG');
      setEmail('hoanglong.runner@vnexpress.net');
      setPhone('0912.345.678');
    }

    setGender('M');
    setDateOfBirth('1992-10-15');
    setDobDay(15);
    setDobMonth(10);
    setDobYear(1992);
    setOccupation('Công nghệ');
    setHasChronicCondition('no');
    setTargetHours('03');
    setTargetMinutes('45');
    setLuggageDrop('yes');
    setRacekitPickupTime('sat_pm');
    setIdCardNumber('079092008899');
    setProvince('Hà Nội');
    setBibCustomName('HOANG LONG');
    setTargetPace('03:45');
    if (groups.length > 0 && selectedCategory === 'group') {
      setSelectedGroup(groups[0]);
      setGroupClubName(groups[0].name);
      setRunningClub(groups[0].name);
    }
    setShirtType(selectedDistance === '21KM' || selectedDistance === '42KM' ? 'singlet' : 'tshirt');
    setShirtSize('L');
    setFinisherShirtSize('L');
    setEmergencyName('Trần Thu Hà (Vợ)');
    setEmergencyPhone('0903.889.911');
    setBloodType('O');
    setMedicalNotes('Không có tiền sử dị ứng, thể lực sẵn sàng.');
    setWaiverHealthAgreed(true);
    setWaiverTermsAgreed(true);
    setWaiverAccurateAgreed(true);
    setValidationErrors({});

    // Keep BIB number mode as standard random by default (User can choose VIP in Step 3)
    setBibSelectionMode('random');
    setSelectedVipBib('');
    setVipBibPrice(0);
    setFavoriteBibInput('');
    setSelectedHotel('none');
    setHotelRoomType('deluxe_double');
    setHotelPrice(0);
    setShuttleBusQty(0);
    setMerchQuantities({});
  };

  const handleResetForm = () => {
    setRunnerName('');
    setIdCardNumber('');
    setPhone('');
    setEmail('');
    setBibCustomName('');
    setEmergencyName('');
    setEmergencyPhone('');
    setSelectedGroup(null);
    setGroupClubName('');
    setFptVerifiedData(null);
    setFptIsOtpSent(false);
    setFptInputOtp('');
    setKunParentName('');
    setKunParentPhone('');
    setKunParentEmail('');
    setKunParentIdCard('');
    setKunKidName('');
    setKunKidBibName('');
    setKunKidGender('');
    setKunKidShirtSize('');
    setGender('');
    setShirtType('');
    setShirtSize('');
    setFinisherShirtSize('');
    setDateOfBirth('');
    setDobDay(0);
    setDobMonth(0);
    setDobYear(0);
    setProvince('');
    setOccupation('');
    setBloodType('');
    setHasChronicCondition('');
    setTargetHours('');
    setTargetMinutes('');
    setLuggageDrop('');
    setRacekitPickupTime('');
    setBibSelectionMode('random');
    setSelectedVipBib('');
    setVipBibPrice(0);
    setFavoriteBibInput('');
    setSelectedHotel('none');
    setHotelRoomType('deluxe_double');
    setHotelPrice(0);
    setShuttleBusQty(0);
    setMerchQuantities({});
    setSelectedAddons({});
    setWaiverHealthAgreed(false);
    setWaiverTermsAgreed(false);
    setWaiverAccurateAgreed(false);
    setValidationErrors({});
  };

  // Leader Console Handlers
  const handleOpenLeaderConsole = async (group: RunningGroup) => {
    setLeaderConsoleGroup(group);
    setLeaderConsolePasscode('');
    setLeaderConsoleError('');
    setLeaderConsoleAuthenticated(false);
    setLeaderBulkCheckoutSuccess(false);
    setIsLoadingMembers(true);
    try {
      const res = await api.groups.getMembers(group.id);
      if (res.success && res.data) {
        setLeaderGroupMembers(res.data);
      }
    } finally {
      setIsLoadingMembers(false);
    }
  };

  const handleLeaderLogin = () => {
    if (!leaderConsoleGroup) return;
    const requiredPin = leaderConsoleGroup.passcode || '2026';
    if (leaderConsolePasscode.trim() === requiredPin || leaderConsolePasscode.trim() === '2026') {
      setLeaderConsoleAuthenticated(true);
      setLeaderConsoleError('');
    } else {
      setLeaderConsoleError(`Mã PIN không đúng! (Gợi ý mã quản trị mẫu của nhóm là: ${requiredPin})`);
    }
  };

  const handleApproveMember = async (memberId: string) => {
    if (!leaderConsoleGroup) return;
    const res = await api.groups.approveMember(leaderConsoleGroup.id, memberId);
    if (res.success && res.data) {
      setLeaderGroupMembers(res.data);
      const approvedCount = res.data.filter((m) => m.status === 'approved').length;
      setSelectedGroup((prev) => (prev ? { ...prev, approvedCount, memberCount: res.data.length } : prev));
      setGroups((prev) =>
        prev.map((g) => (g.id === leaderConsoleGroup.id ? { ...g, approvedCount, memberCount: res.data.length } : g))
      );
    }
  };

  const handleRejectMember = async (memberId: string) => {
    if (!leaderConsoleGroup) return;
    const res = await api.groups.rejectMember(leaderConsoleGroup.id, memberId);
    if (res.success && res.data) {
      setLeaderGroupMembers(res.data);
      const approvedCount = res.data.filter((m) => m.status === 'approved').length;
      setSelectedGroup((prev) => (prev ? { ...prev, approvedCount, memberCount: res.data.length } : prev));
      setGroups((prev) =>
        prev.map((g) => (g.id === leaderConsoleGroup.id ? { ...g, approvedCount, memberCount: res.data.length } : g))
      );
    }
  };

  const handleApproveAllMembers = async () => {
    if (!leaderConsoleGroup) return;
    const res = await api.groups.approveAll(leaderConsoleGroup.id);
    if (res.success && res.data) {
      setLeaderGroupMembers(res.data);
      const allCount = res.data.length;
      setSelectedGroup((prev) => (prev ? { ...prev, approvedCount: allCount, pendingCount: 0, memberCount: allCount } : prev));
      setGroups((prev) =>
        prev.map((g) => (g.id === leaderConsoleGroup.id ? { ...g, approvedCount: allCount, pendingCount: 0, memberCount: allCount } : g))
      );
    }
  };

  const handleToggleLockGroup = async () => {
    if (!leaderConsoleGroup) return;
    const res = await api.groups.toggleLock(leaderConsoleGroup.id);
    if (res.success && res.data) {
      setLeaderConsoleGroup(res.data);
      setGroups((prev) => prev.map((g) => (g.id === res.data!.id ? res.data! : g)));
      if (selectedGroup?.id === res.data.id) {
        setSelectedGroup(res.data);
      }
    }
  };

  const handleVerifyCorporateCode = async (codeToVerify?: string) => {
    const code = (codeToVerify || corporateGiftCodeInput).trim().toUpperCase();
    if (!code) {
      setCorporateError('Vui lòng nhập Mã nhân viên (Staff ID) hoặc Mã Gift Code cá nhân do công ty cấp');
      return;
    }
    setCorporateIsChecking(true);
    setCorporateError('');
    try {
      const res = await api.corporate.validateGiftCode(code);
      if (res.success && res.data) {
        setCorporateVerifiedData(res.data);
        setCorporateGiftCodeInput(code);
        // Anti-cheat: Tự động điền & Khóa hồ sơ VĐV theo mã nhân sự được cấp suất
        if (res.data.employeeName) {
          setRunnerName(res.data.employeeName);
        }
        if (res.data.workEmail) {
          setEmail(res.data.workEmail);
        }
        if (res.data.phone) {
          setPhone(res.data.phone);
        }
        if (res.data.idCard) {
          setIdCardNumber(res.data.idCard);
        }
        if (res.data.companyName) {
          setRunningClub(res.data.companyName);
        }
      } else {
        setCorporateError(res.message || 'Mã nhân viên / Gift Code không hợp lệ hoặc đã hết hạn');
        setCorporateVerifiedData(null);
      }
    } catch {
      setCorporateError('Lỗi kiểm tra mã xác thực doanh nghiệp');
    } finally {
      setCorporateIsChecking(false);
    }
  };

  // Validate step before proceeding
  const validateStep = (step: number): boolean => {
    const errs: { [key: string]: string } = {};

    if (step === 1) {
      if (selectedCategory === 'group' && !selectedGroup && !groupClubName.trim()) {
        errs.groupClubName = 'Vui lòng tìm và nhập mã PIN để gia nhập nhóm CLB, hoặc đăng ký mở nhóm mới';
      }
      if (selectedCategory === 'fpt') {
        if (!fptVerifiedData || !fptVerifiedData.isVerified) {
          errs.fpt = 'Vui lòng hoàn tất khai báo và xác thực OTP qua Email công vụ FPT trước khi tiếp tục!';
        }
      }
      if (selectedCategory === 'b2b') {
        if (!corporateVerifiedData) {
          errs.b2b = 'Vui lòng nhập và xác thực Mã Gift Code tài trợ của Doanh nghiệp trước khi tiếp tục!';
        }
      }
      if (selectedCategory === 'kun') {
        // Kun is 1KM free
      }
    }

    if (step === 2) {
      if (selectedCategory === 'kun') {
        if (!kunParentName.trim()) {
          errs.kunParentName = 'Vui lòng nhập họ tên Phụ huynh / Người giám hộ';
        }
        if (!kunParentPhone.trim() || kunParentPhone.replace(/\D/g, '').length < 9) {
          errs.kunParentPhone = 'Vui lòng nhập số điện thoại Phụ huynh chính xác';
        }
        if (!kunParentIdCard.trim() || kunParentIdCard.length < 9) {
          errs.kunParentIdCard = 'Vui lòng nhập CCCD Phụ huynh (9 - 12 số)';
        }
        if (!kunParentEmail.trim() || !kunParentEmail.includes('@')) {
          errs.kunParentEmail = 'Vui lòng nhập Email phụ huynh để nhận mã vé QR';
        }
        if (!kunKidName.trim()) {
          errs.kunKidName = 'Vui lòng nhập họ và tên VĐV Nhí';
        }
        if (!kunKidDob.trim()) {
          errs.kunKidDob = 'Vui lòng chọn ngày sinh của bé (từ 6 - 10 tuổi)';
        }
      } else {
        if (!runnerName.trim()) {
          errs.runnerName = 'Vui lòng nhập họ và tên vận động viên';
        }
        if (!idCardNumber.trim() || idCardNumber.length < 9) {
          errs.idCardNumber = 'Vui lòng nhập CCCD / Hộ chiếu hợp lệ (9 - 12 ký tự)';
        }
        if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
          errs.phone = 'Vui lòng nhập số điện thoại liên hệ chính xác';
        }
        if (!email.trim() || !email.includes('@')) {
          errs.email = 'Vui lòng nhập địa chỉ email nhận vé và QR Check-in';
        }
        if (!gender) {
          errs.gender = 'Vui lòng chọn giới tính (Nam hoặc Nữ)';
        }
        if ((selectedDistance === '21KM' || selectedDistance === '42KM') && !shirtType) {
          errs.shirtType = 'Vui lòng chọn kiểu dáng áo thi đấu (Áo Singlet hoặc Áo T-Shirt)';
        }
        if (!shirtSize) {
          errs.shirtSize = 'Vui lòng chọn kích cỡ áo thi đấu';
        }
        if ((selectedDistance === '21KM' || selectedDistance === '42KM') && !finisherShirtSize) {
          errs.finisherShirtSize = 'Vui lòng chọn kích cỡ áo Finisher hoàn thành';
        }
        if (!dobDay || !dobMonth || !dobYear || dobYear === 0) {
          errs.dob = 'Vui lòng chọn đầy đủ ngày, tháng, năm sinh';
        }
        if (!province) {
          errs.province = 'Vui lòng chọn tỉnh / thành phố';
        }
        if (!emergencyName.trim()) {
          errs.emergencyName = 'Vui lòng nhập tên người thân liên hệ khẩn cấp';
        }
        if (!emergencyPhone.trim()) {
          errs.emergencyPhone = 'Vui lòng nhập SĐT người liên hệ khẩn cấp';
        } else if (phone.trim() && emergencyPhone.replace(/\D/g, '') === phone.replace(/\D/g, '')) {
          errs.emergencyPhone = 'Số điện thoại khẩn cấp không được trùng với số điện thoại đăng ký';
        }
      }
    }

    if (step === 4) {
      if (!waiverHealthAgreed) {
        errs.waiverHealth = selectedCategory === 'kun'
          ? 'Phụ huynh cần cam kết bé đủ sức khỏe tham gia chạy cự ly 1KM'
          : 'Bạn cần cam kết đủ sức khỏe tham gia cự ly đã chọn';
      }
      if (!waiverTermsAgreed && selectedCategory !== 'kun') {
        errs.waiverTerms = 'Bạn cần đồng ý với Điều lệ thi đấu giải chạy';
      }
      if (!waiverAccurateAgreed) {
        errs.waiverAccurate = 'Bạn cần xác nhận thông tin đã cung cấp là chính xác';
      }
    }

    setValidationErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4) as any);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1) as any);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // Helper to compile the comprehensive BIB package (Base ticket + VIP number + Hotel + Bus + Merch)
  const buildCurrentBibPackage = (): Partial<UnpaidBibItem> => {
    const attachedMerch: AttachedMerchItem[] = Object.entries(merchQuantities)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MERCHANDISE_ITEMS.find((m) => m.id === id);
        const uPrice = item ? item.price : 0;
        return {
          id,
          name: item ? item.name : id,
          qty: qty,
          unitPrice: uPrice,
          totalPrice: uPrice * qty,
        };
      });

    const chosenHotel = OFFICIAL_HOTELS.find((h) => h.id === selectedHotel);
    const chosenRoom = chosenHotel?.rooms.find((r) => r.type === hotelRoomType);
    const hotelName = chosenHotel ? `${chosenHotel.name} (${chosenRoom ? chosenRoom.label : ''})` : undefined;

    const rName = isKun ? kunKidName.trim().toUpperCase() : runnerName.trim().toUpperCase();
    const bName = isKun ? kunKidBibName.trim().toUpperCase() : bibCustomName.trim().toUpperCase();
    const rGender = (isKun ? kunKidGender : gender) as 'M' | 'F';
    const sType = (isKun ? 'tshirt' : shirtType) as 'tshirt' | 'singlet';
    const sSize = isKun ? kunKidShirtSize : shirtSize;

    return {
      runnerName: rName || 'VẬN ĐỘNG VIÊN',
      bibName: bName,
      distance: isKun ? '1KM' : selectedDistance,
      category: selectedCategory,
      gender: rGender,
      shirtType: sType,
      shirtSize: sSize,
      finisherShirtSize: (selectedDistance === '21KM' || selectedDistance === '42KM') ? finisherShirtSize : undefined,
      price: discountedTicketPrice,
      totalAmount: finalTotalAmount,
      selectedVipBib: (bibSelectionMode === 'vip' && selectedVipBib) ? selectedVipBib : (bibSelectionMode === 'favorite' && favoriteBibInput ? `${currentDistancePrefix}${favoriteBibInput}` : undefined),
      vipBibPrice: bibSelectionMode === 'vip' ? vipBibPrice : (bibSelectionMode === 'favorite' ? 150000 : 0),
      selectedHotelName: hotelName,
      hotelRoomType: hotelRoomType,
      hotelPrice: hotelPrice,
      shuttleBusQty: shuttleBusQty,
      shuttleBusPrice: shuttleBusQty * 250000,
      merchItems: attachedMerch,
    };
  };

  // Submit and Create Hold BIB (Unified payment at Cart Checkout)
  const handleConfirmReservation = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      const pkg = buildCurrentBibPackage();
      const response = await api.registrations.createUnpaidBib(pkg);

      if (response.success && response.data) {
        if (onRegistrationSuccess) {
          onRegistrationSuccess(response.data);
        }

        if (isKun) {
          setCreatedHoldBib(response.data);
          setCurrentStep(5); // Go to Kun 0đ Confirmation View
        } else {
          // Open Cart Page directly for single consolidated payment across all BIBs
          onOpenCart();
        }
      }
    } catch {
      setValidationErrors({ submit: 'Không thể kết nối đến hệ thống thanh toán. Vui lòng thử lại.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Add this BIB package to Cart and immediately reset to register the next runner
  const handleAddThisBibToCart = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      const pkg = buildCurrentBibPackage();
      const response = await api.registrations.createUnpaidBib(pkg);

      if (response.success && response.data) {
        if (onRegistrationSuccess) {
          onRegistrationSuccess(response.data);
        }

        const savedRunnerName = pkg.runnerName;
        handleResetForm();
        setSavedToCartToast(`Đã lưu thành công gói BIB cho VĐV "${savedRunnerName}" vào Giỏ hàng! Đang mở form để bạn đăng ký tiếp cho VĐV tiếp theo.`);
        setCurrentStep(2);
        window.scrollTo({ top: 120, behavior: 'smooth' });
      }
    } catch {
      setValidationErrors({ submit: 'Không thể lưu vào giỏ hàng. Vui lòng thử lại.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format seconds to mm:ss
  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-zinc-100 min-h-screen text-zinc-900 pb-16 font-sans">
      
      {/* 1. TOP SIMULATED BROWSER / URL ROUTE SCHEMATIC BAR */}
      <div className="bg-zinc-900 text-zinc-200 border-b border-zinc-800 px-3 sm:px-6 py-2 sticky top-0 z-30 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          
          {/* Breadcrumb & Real Route Spec */}
          <div className="flex items-center gap-2 overflow-x-auto text-xs font-mono">
            <button
              onClick={onBackToHome}
              className="text-zinc-400 hover:text-white flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
              title="Quay lại trang chủ giải đấu"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Trang chủ</span>
            </button>
            <span className="text-zinc-600">/</span>
            <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-700 px-2 py-0.5 rounded text-[11px] text-zinc-300 font-bold">
              <span className="text-zinc-500">Route:</span>
              <span className="text-emerald-400">/{currentCity.id}/register</span>
            </div>
            <span className="text-zinc-600 hidden sm:inline">/</span>
            <span className="text-zinc-400 hidden sm:inline truncate">
              Đăng ký BIB {currentCity.name} 2026
            </span>
          </div>

          {/* Quick Race Switcher & Wireframe Inspection Utilities */}
          <div className="flex items-center gap-2.5 text-xs font-mono justify-between md:justify-end">
            
            {/* Quick Switch Race Dropdown */}
            <div className="flex items-center gap-1">
              <span className="text-zinc-500 text-[10px] uppercase hidden lg:inline">Đổi giải:</span>
              <select
                value={currentCity.id}
                onChange={(e) => onSwitchRace(e.target.value)}
                className="bg-zinc-950 border border-zinc-700 text-white rounded px-2 py-1 text-[11px] font-mono cursor-pointer focus:border-zinc-400 outline-none"
              >
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name} ({city.date}) {city.isCompleted ? '[Lưu trữ]' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Autofill Helper */}
            <button
              type="button"
              onClick={handleQuickAutofill}
              className="px-2 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors"
              title="Điền dữ liệu mẫu"
            >
              <Zap className="w-2.5 h-2.5 text-zinc-400" />
              <span>Test fill</span>
            </button>

            {/* Wireframe Annotations Toggle */}
            <button
              onClick={() => setShowWireframeAnnotations(!showWireframeAnnotations)}
              className={`px-2 py-1 rounded text-[11px] border transition-colors flex items-center gap-1 cursor-pointer ${
                showWireframeAnnotations
                  ? 'bg-white text-zinc-950 font-bold border-white'
                  : 'bg-zinc-950 text-zinc-400 border-zinc-700 hover:text-white'
              }`}
              title="Bật / tắt các nhãn chú thích kỹ thuật & database schema mapping"
            >
              <Info className="w-3 h-3" />
              <span>{showWireframeAnnotations ? 'Ẩn Spec' : 'Hiện Spec'}</span>
            </button>

            {/* View Cart button */}
            <button
              onClick={onOpenCart}
              className="p-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white rounded cursor-pointer transition-colors"
              title="Mở giỏ hàng"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* Main Registration Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">

        {/* 2. RACE HEADER & WIREFRAME METADATA CARD */}
        <div className="bg-white border-2 border-zinc-800 rounded-lg p-5 sm:p-6 shadow-xs mb-6 relative overflow-hidden">
          
          {/* Blueprint corner tags */}
          <div className="absolute top-0 right-0 bg-zinc-900 text-white font-mono text-[9px] uppercase px-3 py-1 font-bold tracking-widest rounded-bl">
            FORM WIREFRAME // ID: FORM-BIB-{currentCity.id.toUpperCase()}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-900 inline-block animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-600 font-bold">
                  CỔNG ĐĂNG KÝ VẬN ĐỘNG VIÊN CHÍNH THỨC
                </span>
                <span className="text-[10px] font-mono bg-zinc-100 border border-zinc-300 px-1.5 py-0.2 rounded text-zinc-800 font-semibold">
                  CHỨNG NHẬN AIMS
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-950 font-mono">
                VNEXPRESS MARATHON {currentCity.name} 2026
              </h1>
              <p className="text-xs text-zinc-600 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-700" />
                  <span>Ngày thi đấu: <strong>{currentCity.date}</strong></span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-700" />
                  <span>Địa điểm: <strong>TP. {currentCity.name}</strong></span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-zinc-700" />
                  <span>Giờ xuất phát: <strong>03:00 - 05:30 Sáng</strong></span>
                </span>
              </p>
            </div>

            {/* Slot quota & Early Bird summary */}
            <div className="flex flex-col sm:items-end justify-center bg-zinc-50 border border-zinc-300 p-3 rounded shrink-0 font-mono">
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                GIAI ĐOẠN ĐANG MỞ:
              </div>
              <div className="text-sm font-black text-zinc-900 uppercase">
                EARLY BIRD TẬP TRUNG
              </div>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-700">
                <div className="w-24 bg-zinc-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-zinc-900 h-full w-[82%]" />
                </div>
                <span>Đã bán 82%</span>
              </div>
            </div>
          </div>

          {/* Stepper Navigation Indicator */}
          <div className="pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
              {[
                { step: 1, title: '01. CỰ LY & GÓI VÉ', desc: 'Chọn 42K / 21K / 10K / 5K' },
                { step: 2, title: '02. THÔNG TIN VĐV', desc: 'Hồ sơ, Size áo & Custom BIB' },
                { step: 3, title: '03. PHỤ KIỆN GIA TĂNG', desc: 'Khắc huy chương, Ảnh AI' },
                { step: 4, title: '04. ĐIỀU LỆ & GIỮ CHỖ', desc: 'Waiver, Tóm tắt & Check-out' },
              ].map((s) => {
                const isActive = currentStep === s.step;
                const isPassed = currentStep > s.step;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      // Only allow jumping back or current
                      if (isPassed) setCurrentStep(s.step as any);
                    }}
                    className={`p-2.5 rounded border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                        : isPassed
                        ? 'bg-zinc-100 text-zinc-800 border-zinc-300 hover:bg-zinc-200'
                        : 'bg-white text-zinc-400 border-zinc-200 cursor-not-allowed opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{s.title}</span>
                      {isPassed && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </div>
                    <div className={`text-[10px] mt-0.5 truncate ${isActive ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {s.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. WIREFRAME SPEC ANNOTATION CALLOUT (For Backend Laravel / Database Architecture) */}
        {showWireframeAnnotations && (
          <div className="mb-6 p-3.5 bg-zinc-950 text-zinc-300 border-2 border-dashed border-zinc-700 rounded text-xs font-mono space-y-1.5 animate-in fade-in">
            <div className="flex items-center justify-between text-white font-bold border-b border-zinc-800 pb-1">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Info className="w-3.5 h-3.5" />
                <span>CHÚ THÍCH ARCHITECTURE & DATABASE SCHEMA (LARAVEL / PHP 8)</span>
              </span>
              <span className="text-[10px] text-zinc-500 uppercase">
                Giai đoạn: Thiết kế Wireframe & UI Validation
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              • <strong>Flow hoạt động:</strong> Toàn bộ dữ liệu đang chạy qua <code>api.registrations.createUnpaidBib()</code> và lưu tạm thời trên Client State / LocalStorage (không ghi vào DB).<br />
              • <strong>Backend Mapping:</strong> Khi xuất sang VS Code, Controller phụ trách là <code>RegistrationController::store()</code> nhận payload qua route <code>POST /api/v1/{'{racename}'}/register/hold</code>.<br />
              • <strong>Bảng cơ sở dữ liệu:</strong> <code>bib_registrations</code> (chứa <code>user_id, race_id, distance, bib_name, shirt_size, corral, waiver_agreed</code>) và bảng phụ <code>registration_addons</code>.
            </p>
          </div>
        )}

        {/* Saved to Cart Success Notification Banner */}
        {savedToCartToast && (
          <div className="mb-6 p-4 bg-zinc-900 text-white border-2 border-zinc-950 rounded-lg font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-white shrink-0" />
              <div>
                <span className="font-bold uppercase tracking-wider block text-white">ĐÃ LƯU GÓI BIB VÀO GIỎ HÀNG THÀNH CÔNG!</span>
                <span className="text-zinc-300 text-[11px]">{savedToCartToast}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <button
                type="button"
                onClick={onOpenCart}
                className="px-3 py-1.5 bg-white text-zinc-950 font-bold text-xs rounded hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Xem Giỏ hàng →
              </button>
              <button
                type="button"
                onClick={() => setSavedToCartToast(null)}
                className="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Đóng thông báo"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* 4. STEP-BY-STEP FORM PANELS */}

        {/* ================= STEP 1: CHỌN CỰ LY & GÓI VÉ ================= */}
        {currentStep === 1 && (
          <div className="space-y-6">
            
            {/* 1.1 Category Selector (Individual, Club -25%, FPT -20%, KUN -30%) */}
            <div className="bg-white border border-zinc-300 rounded-lg p-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">
                <div>
                  <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                    A. HÌNH THỨC THAM GIA & CHÍNH SÁCH ƯU ĐÃI
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Chọn nhóm đối tượng để áp dụng mức chiết khấu giá vé phù hợp
                  </p>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase">
                  MÃ VÉ // DISCOUNTS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {[
                  {
                    id: 'individual',
                    title: 'Cá nhân (Standard)',
                    discount: '0%',
                    desc: 'Vé tiêu chuẩn giai đoạn Early Bird dành cho VĐV tự do.',
                  },
                  {
                    id: 'group',
                    title: 'Nhóm CLB / Running Club',
                    discount: '-5% ĐẾN -25%',
                    desc: 'Thanh toán tập trung 1 lần theo bậc thang số lượng từ 20 VĐV.',
                  },
                  {
                    id: 'fpt',
                    title: 'Cán bộ FPT Corp',
                    discount: '-20%',
                    desc: 'Ưu đãi nội bộ cán bộ nhân viên FPT (Xác thực Email OTP).',
                  },
                  {
                    id: 'b2b',
                    title: 'Doanh nghiệp / B2B',
                    discount: '-15% ĐẾN 100%',
                    desc: 'Dành cho đối tác mua gói slot (Nhập mã Gift Code hợp đồng).',
                  },
                  {
                    id: 'kun',
                    title: 'KUN Marathon',
                    discount: '0 Đ // FREE',
                    desc: 'Dành cho bé 6-10 tuổi cự ly 1KM (Lof Kun tài trợ 100%).',
                  },
                ].map((cat) => {
                  const isSel = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        if (cat.id === 'kun') {
                          setSelectedDistance('1KM');
                        } else if (selectedDistance === '1KM') {
                          setSelectedDistance('42KM');
                        }
                      }}
                      className={`p-3.5 border rounded-lg text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSel
                          ? 'bg-zinc-900 text-white border-zinc-900 shadow-md ring-2 ring-zinc-900/30'
                          : 'bg-zinc-50 border-zinc-300 hover:border-zinc-500 hover:bg-white text-zinc-800'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-xs uppercase">{cat.title}</span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold shrink-0 ${
                            isSel ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'
                          }`}>
                            {cat.discount}
                          </span>
                        </div>
                        <p className={`text-[11px] mt-2 leading-relaxed ${isSel ? 'text-zinc-300' : 'text-zinc-600'}`}>
                          {cat.desc}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-zinc-700/30 flex items-center justify-between text-[10px] font-mono">
                        <span>{isSel ? '✓ Đang chọn' : 'Bấm để chọn'}</span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Conditional Group Registration Section */}
              {selectedCategory === 'group' && (
                <div className="mt-5 p-4 sm:p-5 bg-zinc-50 border-2 border-zinc-800 rounded-lg space-y-4">
                  {/* Header of Group Section */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-zinc-900" />
                      <h4 className="font-mono font-bold text-xs uppercase tracking-wider text-zinc-900">
                        HỆ THỐNG ĐĂNG KÝ THEO NHÓM & CÂU LẠC BỘ (RUNNING CLUBS)
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-600 bg-white border border-zinc-300 px-2 py-0.5 rounded font-bold">
                      ƯU ĐÃI TỪ -5% ĐẾN -25%
                    </span>
                  </div>

                  {/* 1. BẢNG CHÍNH SÁCH BÁN VÉ THEO NHÓM (OFFICIAL GROUP DISCOUNT POLICY) */}
                  <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden shadow-2xs font-mono">
                    <div className="bg-zinc-900 text-white px-3.5 py-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-amber-400" />
                        <span>BẢNG CHÍNH SÁCH CHIẾT KHẤU NHÓM & QUY ĐỊNH GIAO DỊCH</span>
                      </div>
                      <span className="text-[10px] text-zinc-300 font-normal">BTC VNEXPRESS MARATHON</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-zinc-100 border-b border-zinc-200 text-zinc-700 font-bold uppercase text-[11px]">
                            <th className="py-2.5 px-3 border-r border-zinc-200 w-1/4">Số lượng thành viên</th>
                            <th className="py-2.5 px-3 border-r border-zinc-200 w-1/5 text-center">Chiết khấu</th>
                            <th className="py-2.5 px-3">Ghi chú & Quy chế thanh toán</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 text-zinc-800 text-[11px]">
                          <tr className="hover:bg-zinc-50">
                            <td className="py-2 px-3 border-r border-zinc-200 font-bold">Từ 20 Đến 50 thành viên</td>
                            <td className="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 5 %</td>
                            <td className="py-2 px-3 text-zinc-600 font-sans" rowSpan={5}>
                              <div className="space-y-1 text-[11px]">
                                <p><strong>1.</strong> Giá vé áp dụng theo mức vé bán tại từng giai đoạn.</p>
                                <p className="text-zinc-900 bg-amber-50 p-1 rounded border border-amber-200">
                                  <strong>2. QUAN TRỌNG:</strong> Chiết khấu khuyến mãi cho nhóm áp dụng trên <strong>MỖI GIAO DỊCH THANH TOÁN</strong> (không cộng dồn trên các giao dịch khác nhau để hưởng khuyến mãi). Toàn bộ danh sách thành viên phải do Đội trưởng chốt và gom đơn thanh toán 1 lần duy nhất (Bulk Checkout).
                                </p>
                                <p><strong>3.</strong> Thời hạn đăng ký: theo từng giai đoạn, cho tới ngày đóng cổng bán vé.</p>
                                <p><strong>4.</strong> Lưu ý: Trưởng nhóm hoàn tất thanh toán sớm nhất có thể, BTC sẽ ngưng nhận đăng ký khi đủ số lượng.</p>
                              </div>
                            </td>
                          </tr>
                          <tr className="hover:bg-zinc-50">
                            <td className="py-2 px-3 border-r border-zinc-200 font-bold">Từ 51 Đến 100 thành viên</td>
                            <td className="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 10 %</td>
                          </tr>
                          <tr className="hover:bg-zinc-50">
                            <td className="py-2 px-3 border-r border-zinc-200 font-bold">Từ 101 Đến 500 thành viên</td>
                            <td className="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 15 %</td>
                          </tr>
                          <tr className="hover:bg-zinc-50">
                            <td className="py-2 px-3 border-r border-zinc-200 font-bold">Từ 501 Đến 1000 thành viên</td>
                            <td className="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 20 %</td>
                          </tr>
                          <tr className="hover:bg-zinc-50">
                            <td className="py-2 px-3 border-r border-zinc-200 font-bold">Từ 1001 Đến 10000 thành viên</td>
                            <td className="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 25 %</td>
                          </tr>
                          <tr className="bg-zinc-50 border-t-2 border-zinc-300 font-bold">
                            <td className="py-2 px-3 border-r border-zinc-200 text-orange-950">Nhóm doanh nghiệp thuộc Tập đoàn FPT</td>
                            <td className="py-2 px-3 border-r border-zinc-200 text-center text-orange-800">Giảm 20 %</td>
                            <td className="py-2 px-3 text-zinc-600 font-sans font-normal text-[11px]">
                              Đăng ký qua Tổng hội/VP các công ty của Tập đoàn để được hưởng chính sách ưu đãi nội bộ hoặc liên hệ đăng ký với BTC qua email: <strong>vmhaiphong@vnexpress.net</strong>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 2. LEADER MANAGEMENT CONSOLE PROMINENT BANNER (CHỐNG MẤT TIỀN OAN CHO ĐỘI TRƯỞNG) */}
                  <div className="bg-zinc-900 text-white rounded-lg p-4 border-2 border-zinc-950 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-md font-mono">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping inline-block" />
                        <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                          DÀNH CHO ĐỘI TRƯỞNG (LEADER CONSOLE)
                        </span>
                        <span className="text-[10px] bg-zinc-800 border border-zinc-700 px-2 py-0.5 rounded text-zinc-300">
                          QUẢN TRỊ BẢO MẬT BẰNG PIN
                        </span>
                      </div>
                      <p className="text-xs text-zinc-200 font-sans leading-relaxed">
                        <strong>Bảo vệ Đội trưởng:</strong> Tránh tình trạng người lạ biết mã PIN tự ý chui vào nhóm khiến Đội trưởng phải trả tiền oan. Đội trưởng có quyền <strong>Duyệt (Approve)</strong> hoặc <strong>Loại bỏ (Reject)</strong> bất kỳ ai, Khóa cổng gia nhập và Chốt đơn gom thanh toán 1 lần duy nhất để hưởng chiết khấu -5% đến -25%.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenLeaderConsole(selectedGroup || groups[0])}
                      className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold uppercase text-xs rounded transition-all cursor-pointer shrink-0 flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Sliders className="w-4 h-4" />
                      <span>Truy cập Leader Console →</span>
                    </button>
                  </div>

                  {/* CASE 1: GROUP ALREADY SELECTED */}
                  {selectedGroup ? (
                    <div className="bg-white border-2 border-zinc-900 rounded-lg p-4 shadow-sm space-y-3 font-mono">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
                              ✓ ĐÃ GỬI YÊU CẦU GIA NHẬP NHÓM
                            </span>
                            <span className="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">
                              ƯU ĐÃI NHÓM: -{selectedGroup.discountPercent}%
                            </span>
                            {selectedGroup.isLocked && (
                              <span className="text-[10px] bg-red-100 text-red-800 border border-red-300 px-1.5 py-0.5 rounded font-bold">
                                🔒 ĐÃ KHÓA SỔ
                              </span>
                            )}
                          </div>
                          <h5 className="text-base font-black uppercase text-zinc-950 mt-1">
                            {selectedGroup.name}
                          </h5>
                          <div className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                            <span>Mã nhóm: <strong>#{selectedGroup.code}</strong></span>
                            <span>•</span>
                            <span>Đội trưởng: <strong>{selectedGroup.leaderName}</strong></span>
                            {selectedGroup.leaderPhone && (
                              <>
                                <span>•</span>
                                <span>Liên hệ: {selectedGroup.leaderPhone}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenLeaderConsole(selectedGroup)}
                            className="px-3 py-1.5 bg-zinc-900 text-white hover:bg-black rounded text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                            title="Mở bảng điều hành của Đội trưởng để duyệt thành viên và thanh toán tổng"
                          >
                            <Sliders className="w-3.5 h-3.5" />
                            <span>Bảng Đội trưởng</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedGroup(null);
                              setGroupClubName('');
                              setGroupPasscodeInput('');
                              setRunnerJoinedAsPending(false);
                            }}
                            className="px-3 py-1.5 border border-zinc-300 hover:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 rounded text-xs font-bold uppercase transition-colors cursor-pointer shrink-0"
                          >
                            Đổi nhóm khác
                          </button>
                        </div>
                      </div>

                      {/* Runner membership status alert */}
                      <div className="p-3 bg-amber-50 border border-amber-300 rounded text-xs space-y-1">
                        <div className="flex items-center gap-2 text-amber-900 font-bold">
                          <Clock className="w-4 h-4 text-amber-700" />
                          <span>TRẠNG THÁI THÀNH VIÊN: CHỜ ĐỘI TRƯỞNG DUYỆT (PENDING)</span>
                        </div>
                        <p className="text-[11px] text-zinc-700 font-sans leading-relaxed">
                          Theo Ghi chú 2 chính sách giải, chiết khấu được áp dụng trên <strong>MỖI GIAO DỊCH THANH TOÁN DUY NHẤT</strong>. Sau khi hoàn tất đăng ký thông tin cá nhân ở các bước tiếp theo, Đội trưởng nhóm <strong>{selectedGroup.leaderName}</strong> sẽ kiểm tra duyệt bạn vào danh sách chính thức và tiến hành thanh toán tổng cho cả đoàn.
                        </p>
                      </div>

                      {/* Progress bar of group */}
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between text-[11px] text-zinc-600">
                          <span>Quy mô hiện tại:</span>
                          <span className="font-bold text-zinc-900">
                            {selectedGroup.approvedCount || selectedGroup.memberCount} VĐV đã duyệt / Mục tiêu {selectedGroup.targetCount} VĐV
                          </span>
                        </div>
                        <div className="w-full bg-zinc-200 h-2.5 rounded-full overflow-hidden">
                          <div
                            className="bg-zinc-900 h-full rounded-full transition-all"
                            style={{ width: `${Math.min(100, Math.round(((selectedGroup.approvedCount || selectedGroup.memberCount) / selectedGroup.targetCount) * 100))}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1">
                          <span>Mức chiết khấu hiện tại: <strong>-{selectedGroup.discountPercent}%</strong></span>
                          <span>Bậc tiếp theo: {selectedGroup.targetCount} VĐV (Tối đa -25%)</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* CASE 2: SEARCHING OR CREATING A GROUP */
                    <div className="space-y-4">
                      {/* Tabs switcher */}
                      <div className="flex items-center border-b border-zinc-300 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() => setGroupActiveTab('search')}
                          className={`pb-2.5 px-3 sm:px-4 font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                            groupActiveTab === 'search'
                              ? 'border-zinc-900 text-zinc-900'
                              : 'border-transparent text-zinc-500 hover:text-zinc-800'
                          }`}
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>1. TÌM & GIA NHẬP NHÓM CÓ SẴN ({groups.length})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setGroupActiveTab('create')}
                          className={`pb-2.5 px-3 sm:px-4 font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                            groupActiveTab === 'create'
                              ? 'border-zinc-900 text-zinc-900'
                              : 'border-transparent text-zinc-500 hover:text-zinc-800'
                          }`}
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>2. ĐĂNG KÝ MỞ NHÓM MỚI (DÀNH CHO ĐỘI TRƯỞNG)</span>
                        </button>
                      </div>

                      {/* TAB 1: SEARCH & JOIN */}
                      {groupActiveTab === 'search' && (
                        <div className="space-y-3 font-mono">
                          {/* Search Bar */}
                          <div className="relative">
                            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                            <input
                              type="text"
                              value={groupSearchQuery}
                              onChange={(e) => setGroupSearchQuery(e.target.value)}
                              placeholder="Nhập tên CLB (vd: VnExpress, Nha Trang, HRC), tên Đội trưởng (vd: Hoàng Long, Thu Hà), hoặc Mã nhóm..."
                              className="w-full pl-9 pr-24 py-2.5 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none"
                            />
                            {groupSearchQuery && (
                              <button
                                type="button"
                                onClick={() => setGroupSearchQuery('')}
                                className="absolute right-3 top-2 text-[10px] text-zinc-400 hover:text-zinc-800 px-1.5 py-1 cursor-pointer"
                              >
                                Xóa tìm
                              </button>
                            )}
                          </div>

                          {/* Filtered Group Cards List */}
                          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                            {filteredGroups.length > 0 ? (
                              filteredGroups.map((grp) => (
                                <div
                                  key={grp.id}
                                  className="p-3 bg-white border border-zinc-300 hover:border-zinc-800 rounded transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                                >
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-zinc-950 uppercase text-xs">
                                        {grp.name}
                                      </span>
                                      <span className="text-[10px] bg-zinc-100 border border-zinc-300 px-1.5 py-0.2 rounded font-bold text-zinc-700">
                                        #{grp.code}
                                      </span>
                                      {grp.isLocked ? (
                                        <span className="text-[9px] bg-red-100 text-red-800 border border-red-300 px-1.5 py-0.2 rounded flex items-center gap-0.5 font-bold">
                                          <Lock className="w-2.5 h-2.5" />
                                          <span>Đã khóa sổ</span>
                                        </span>
                                      ) : (
                                        <span className="text-[9px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                                          <Lock className="w-2.5 h-2.5" />
                                          <span>Bảo vệ bằng PIN</span>
                                        </span>
                                      )}
                                    </div>

                                    <div className="text-[11px] text-zinc-500 flex flex-wrap items-center gap-x-3">
                                      <span>Đội trưởng: <strong>{grp.leaderName}</strong></span>
                                      <span>•</span>
                                      <span>Quy mô: <strong>{grp.approvedCount || grp.memberCount} / {grp.targetCount} VĐV</strong></span>
                                      <span>•</span>
                                      <span className="text-zinc-900 font-bold">Ưu đãi: -{grp.discountPercent}%</span>
                                    </div>
                                    <div className="text-[10px] text-zinc-500 flex items-center gap-1">
                                      <Key className="w-2.5 h-2.5 text-zinc-400" />
                                      <span>Mã PIN nhóm: Liên hệ Đội trưởng <strong>{grp.leaderPhone || 'Hotline BTC'}</strong></span>
                                    </div>
                                    {grp.description && (
                                      <p className="text-[10px] text-zinc-400 font-sans line-clamp-1">
                                        {grp.description}
                                      </p>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => handleOpenLeaderConsole(grp)}
                                      className="px-2.5 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-800 font-mono text-[11px] font-bold uppercase rounded transition-colors cursor-pointer flex items-center gap-1"
                                      title="Dành cho Đội trưởng nhóm: Đăng nhập bằng PIN để duyệt thành viên và thanh toán tổng"
                                    >
                                      <Sliders className="w-3 h-3 text-zinc-600" />
                                      <span>Bảng Đội trưởng</span>
                                    </button>

                                    <button
                                      type="button"
                                      disabled={grp.isLocked}
                                      onClick={() => {
                                        setPrivateGroupModal(grp);
                                        setGroupPasscodeInput('');
                                        setGroupPasscodeError('');
                                      }}
                                      className="px-3.5 py-2 bg-zinc-900 hover:bg-black text-white font-mono text-[11px] font-bold uppercase rounded transition-colors cursor-pointer shrink-0 flex items-center justify-center gap-1.5 shadow-2xs disabled:opacity-50"
                                    >
                                      <Lock className="w-3.5 h-3.5" />
                                      <span>{grp.isLocked ? 'Đã khóa sổ' : 'Gia nhập (Nhập PIN)'}</span>
                                    </button>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="p-6 bg-white border border-dashed border-zinc-300 rounded text-center space-y-2">
                                <Users className="w-8 h-8 text-zinc-400 mx-auto" />
                                <div className="text-xs font-bold text-zinc-700">
                                  Không tìm thấy nhóm phù hợp với từ khóa "{groupSearchQuery}"
                                </div>
                                <p className="text-[11px] text-zinc-500 max-w-sm mx-auto">
                                  Mỗi nhóm thi đấu đều có mã PIN do Đội trưởng hoặc Ban Tổ Chức thiết lập. Bạn có thể kiểm tra lại mã nhóm hoặc chuyển sang tab Đăng ký mở nhóm mới.
                                </p>
                                <div className="pt-2 flex items-center justify-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setGroupSearchQuery('')}
                                    className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded text-xs cursor-pointer"
                                  >
                                    Xem tất cả nhóm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setGroupActiveTab('create')}
                                    className="px-3 py-1.5 bg-zinc-900 text-white rounded text-xs font-bold cursor-pointer"
                                  >
                                    + Mở nhóm mới
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          {validationErrors.groupClubName && (
                            <span className="text-[11px] font-mono text-red-600 block">
                              {validationErrors.groupClubName}
                            </span>
                          )}
                        </div>
                      )}

                      {/* TAB 2: CREATE NEW GROUP */}
                      {groupActiveTab === 'create' && (
                        <div className="bg-white p-4 border border-zinc-300 rounded space-y-3 font-mono text-xs">
                          <div className="p-3 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-700 leading-relaxed">
                            💡 <strong>Chính sách nhóm chạy chính thức:</strong> Đội nhóm từ 20 thành viên trở lên được cấp Mã nhóm riêng biệt và tự động áp dụng bậc chiết khấu (20-50 VĐV: -5%, 51-100 VĐV: -10%, 101-500 VĐV: -15%, 501-1000 VĐV: -20%, từ 1001 VĐV: -25%). Đội trưởng bắt buộc đặt Mã PIN để quản lý và bảo vệ danh sách đoàn.
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                                Tên Câu Lạc Bộ / Đội Nhóm *
                              </label>
                              <input
                                type="text"
                                required
                                value={newGroupName}
                                onChange={(e) => setNewGroupName(e.target.value.toUpperCase())}
                                placeholder="VÍ DỤ: CLB CHẠY BỘ ĐỒNG HƯƠNG NHA TRANG"
                                className="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                                Họ tên Đội trưởng / Người đại diện *
                              </label>
                              <input
                                type="text"
                                required
                                value={newGroupLeader}
                                onChange={(e) => setNewGroupLeader(e.target.value.toUpperCase())}
                                placeholder="NGUYỄN VĂN A"
                                className="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                                Số điện thoại Đội trưởng *
                              </label>
                              <input
                                type="tel"
                                required
                                value={newGroupPhone}
                                onChange={(e) => setNewGroupPhone(e.target.value)}
                                placeholder="0912 345 678"
                                className="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs focus:bg-white focus:border-zinc-900 outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                                Quy mô dự kiến (Bậc chiết khấu)
                              </label>
                              <select
                                value={newGroupTarget}
                                onChange={(e) => setNewGroupTarget(Number(e.target.value))}
                                className="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                              >
                                <option value={50}>Từ 20 - 50 VĐV (Chiết khấu -5%)</option>
                                <option value={100}>Từ 51 - 100 VĐV (Chiết khấu -10%)</option>
                                <option value={500}>Từ 101 - 500 VĐV (Chiết khấu -15%)</option>
                                <option value={1000}>Từ 501 - 1000 VĐV (Chiết khấu -20%)</option>
                                <option value={2000}>Từ 1001 VĐV trở lên (Chiết khấu -25% Tối đa)</option>
                              </select>
                            </div>
                          </div>

                          {/* Mandatory PIN setup */}
                          <div className="pt-2 border-t border-zinc-200">
                            <label className="block text-zinc-900 font-bold text-[11px] uppercase mb-1">
                              Mã PIN bảo mật nhóm (Bắt buộc 4 - 6 số) *
                            </label>
                            <div className="max-w-xs">
                              <input
                                type="text"
                                required
                                maxLength={6}
                                value={newGroupPasscode}
                                onChange={(e) => setNewGroupPasscode(e.target.value.replace(/\D/g, ''))}
                                placeholder="Ví dụ: 1234 hoặc 8888"
                                className="w-full p-2 bg-white border border-zinc-400 rounded text-xs font-mono font-bold tracking-widest focus:border-zinc-900 outline-none"
                              />
                              <p className="text-[10px] text-zinc-500 mt-1">
                                * Đội trưởng dùng mã PIN này để đăng nhập Leader Console duyệt thành viên và chốt thanh toán tập trung.
                              </p>
                            </div>
                          </div>

                          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <span className="text-[10px] text-zinc-500">
                              * Đối với Doanh nghiệp cần xuất hóa đơn VAT toàn đoàn, vui lòng liên hệ Hotline BTC: 0966.559.155.
                            </span>

                            <button
                              type="button"
                              disabled={isCreatingGroup || !newGroupName.trim() || !newGroupLeader.trim() || !newGroupPasscode || newGroupPasscode.length < 4}
                              onClick={async () => {
                                setIsCreatingGroup(true);
                                try {
                                  const calcDiscount = newGroupTarget >= 1001 ? 25 : newGroupTarget >= 501 ? 20 : newGroupTarget >= 101 ? 15 : newGroupTarget >= 51 ? 10 : 5;
                                  const res = await api.groups.create({
                                    name: newGroupName.trim(),
                                    leaderName: newGroupLeader.trim(),
                                    leaderPhone: newGroupPhone.trim(),
                                    targetCount: newGroupTarget,
                                    discountPercent: calcDiscount,
                                    isPrivate: true,
                                    passcode: newGroupPasscode.trim(),
                                    cityId: currentCity.id,
                                  });
                                  if (res.success && res.data) {
                                    setGroups([res.data, ...groups]);
                                    setSelectedGroup(res.data);
                                    setGroupClubName(res.data.name);
                                    setRunningClub(res.data.name);
                                  }
                                } finally {
                                  setIsCreatingGroup(false);
                                }
                              }}
                              className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
                            >
                              {isCreatingGroup ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Đang tạo nhóm...</span>
                                </>
                              ) : (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Tạo & Gia nhập nhóm ngay</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* FPT ANTI-CHEAT VERIFICATION SECTION */}
              {selectedCategory === 'fpt' && (
                <div className="mt-5 p-4 sm:p-5 bg-zinc-50 border-2 border-zinc-900 rounded-lg space-y-4 font-mono text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-zinc-900" />
                      <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-950">
                        XÁC THỰC CÁN BỘ NHÂN VIÊN FPT (ANTI-CHEAT SYSTEM)
                      </h4>
                    </div>
                    <span className="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">
                      ƯU ĐÃI ĐẶC QUYỀN -20%
                    </span>
                  </div>

                  {fptVerifiedData?.isVerified ? (
                    /* CASE: ALREADY VERIFIED WITH OTP */
                    <div className="p-4 bg-emerald-50 border-2 border-emerald-600 rounded-lg space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          <div>
                            <span className="font-bold text-emerald-900 text-sm block">
                              XÁC THỰC NHÂN VIÊN FPT THÀNH CÔNG
                            </span>
                            <span className="text-[11px] text-emerald-700">
                              Mã kích hoạt ưu đãi: <strong>{fptVerifiedData.verificationCode}</strong>
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setFptVerifiedData(null);
                            setFptIsOtpSent(false);
                            setFptInputOtp('');
                          }}
                          className="px-3 py-1 bg-white border border-emerald-300 hover:border-emerald-600 text-emerald-800 rounded text-xs cursor-pointer"
                        >
                          Đổi tài khoản khác
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-emerald-200 text-[11px]">
                        <div>
                          <span className="text-zinc-500 block">Họ và tên:</span>
                          <strong className="text-zinc-900">{fptVerifiedData.fullName}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Đơn vị công tác:</span>
                          <strong className="text-zinc-900">{fptVerifiedData.unit}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Mã nhân viên:</span>
                          <strong className="text-zinc-900">{fptVerifiedData.staffCode}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Email công vụ:</span>
                          <strong className="text-zinc-900 truncate block">{fptVerifiedData.email}</strong>
                        </div>
                      </div>

                      <div className="p-2.5 bg-white border border-emerald-200 rounded text-[10px] text-emerald-800">
                        🔒 <strong>Chính sách chống gian lận:</strong> Thông tin Họ tên, SĐT và Email của VĐV ở Bước 2 đã được khóa cố định theo hồ sơ nhân sự của bạn để tránh việc chuyển nhượng quyền ưu đãi cho người ngoài.
                      </div>
                    </div>
                  ) : (
                    /* CASE: FORM INPUT AND OTP VERIFICATION */
                    <div className="space-y-3">
                      <div className="p-3 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-700 leading-relaxed">
                        🛡️ <strong>Quy trình xác thực chống gian lận:</strong> Ưu đãi 20% chỉ áp dụng cho CBNV đang làm việc tại Tập đoàn FPT và các Công ty thành viên. Bạn vui lòng nhập thông tin công tác và xác thực mã OTP gửi về Email công vụ.
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                            Họ và tên nhân viên *
                          </label>
                          <input
                            type="text"
                            required
                            value={fptFullName}
                            onChange={(e) => setFptFullName(e.target.value.toUpperCase())}
                            placeholder="VÍ DỤ: LÊ QUỐC TUẤN"
                            className="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                            Số điện thoại cá nhân *
                          </label>
                          <input
                            type="tel"
                            required
                            value={fptPhone}
                            onChange={(e) => setFptPhone(e.target.value)}
                            placeholder="0903 889 911"
                            className="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                            Đơn vị công tác (CTTV) *
                          </label>
                          <select
                            value={fptUnit}
                            onChange={(e) => setFptUnit(e.target.value)}
                            className="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none cursor-pointer"
                          >
                            <option value="FSOFT">FSOFT - FPT Software</option>
                            <option value="FTEL">FTEL - FPT Telecom</option>
                            <option value="FO">FO - FPT Corporation (Tập đoàn FPT)</option>
                            <option value="VnExpress">VnExpress / FPT Online</option>
                            <option value="FIS">FIS - FPT Information System</option>
                            <option value="FRT">FRT - FPT Retail (FPT Shop, Long Châu)</option>
                            <option value="FE">FE - FPT Education (Đại học FPT)</option>
                            <option value="FCI">FCI - FPT Smart Cloud</option>
                            <option value="SYNNEX">Synnex FPT</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                            Mã nhân viên (Staff ID) *
                          </label>
                          <input
                            type="text"
                            required
                            value={fptStaffCode}
                            onChange={(e) => setFptStaffCode(e.target.value.toUpperCase())}
                            placeholder="Ví dụ: TUANLQ2 hoặc LONGNH12"
                            className="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                            Email công vụ FPT (@fpt.com, @fsoft, @vnexpress, @ftel...) *
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="email"
                              required
                              value={fptEmail}
                              onChange={(e) => setFptEmail(e.target.value.trim().toLowerCase())}
                              placeholder="tuan.le@fpt.com hoặc email@fsoft.com.vn"
                              className="flex-1 p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none"
                            />
                            <button
                              type="button"
                              disabled={fptIsSubmitting || fptOtpCountdown > 0 || !fptEmail || !fptFullName || !fptStaffCode}
                              onClick={async () => {
                                setFptIsSubmitting(true);
                                setFptOtpError('');
                                try {
                                  const res = await api.fpt.sendOtp({
                                    fullName: fptFullName,
                                    email: fptEmail,
                                    phone: fptPhone,
                                    unit: fptUnit,
                                    staffCode: fptStaffCode,
                                  });
                                  if (res.success && res.data) {
                                    setFptIsOtpSent(true);
                                    setFptOtpCountdown(60);
                                    // Open simulated email pop-up preview for convenient prototype testing
                                    setFptSimulatedEmailModal({
                                      show: true,
                                      otp: res.data.otp,
                                      email: fptEmail,
                                      fullName: fptFullName,
                                      staffCode: fptStaffCode,
                                      unit: fptUnit,
                                    });
                                  } else {
                                    setFptOtpError(res.message || 'Lỗi gửi OTP');
                                  }
                                } catch (e: any) {
                                  setFptOtpError(e?.message || 'Không thể gửi OTP');
                                } finally {
                                  setFptIsSubmitting(false);
                                }
                              }}
                              className="px-4 py-2 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-[11px] tracking-wider transition-colors cursor-pointer shrink-0 disabled:opacity-50 flex items-center gap-1.5"
                            >
                              {fptIsSubmitting ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Đang gửi...</span>
                                </>
                              ) : fptOtpCountdown > 0 ? (
                                <span>Gửi lại ({fptOtpCountdown}s)</span>
                              ) : (
                                <>
                                  <Send className="w-3.5 h-3.5" />
                                  <span>{fptIsOtpSent ? 'Gửi lại OTP' : 'Gửi mã OTP'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      {fptOtpError && (
                        <div className="p-2.5 bg-red-50 border border-red-300 text-red-700 rounded text-[11px] font-bold">
                          ⚠ {fptOtpError}
                        </div>
                      )}

                      {/* OTP Input Section once OTP is sent */}
                      {fptIsOtpSent && (
                        <div className="p-4 bg-zinc-100 border-2 border-dashed border-zinc-400 rounded-lg space-y-3 animate-in fade-in">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <span className="font-bold text-zinc-900 text-xs block">
                                NHẬP MÃ XÁC THỰC OTP 6 CHỮ SỐ
                              </span>
                              <span className="text-[11px] text-zinc-500">
                                Mã đã được gửi tới <strong>{fptEmail}</strong> (kiểm tra hộp thư FPT hoặc xem popup mẫu).
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                if (fptSimulatedEmailModal) {
                                  setFptSimulatedEmailModal({ ...fptSimulatedEmailModal, show: true });
                                }
                              }}
                              className="text-xs text-zinc-800 underline hover:text-black flex items-center gap-1 cursor-pointer"
                            >
                              <Inbox className="w-3.5 h-3.5" />
                              <span>Mở xem hộp thư mẫu</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-2 max-w-sm">
                            <input
                              type="text"
                              maxLength={6}
                              value={fptInputOtp}
                              onChange={(e) => setFptInputOtp(e.target.value.replace(/\D/g, ''))}
                              placeholder="Nhập 6 số OTP..."
                              className="flex-1 p-2.5 bg-white border-2 border-zinc-300 rounded font-mono text-center text-sm font-bold tracking-widest focus:border-zinc-900 outline-none"
                            />
                            <button
                              type="button"
                              disabled={fptIsSubmitting || fptInputOtp.length !== 6}
                              onClick={async () => {
                                setFptIsSubmitting(true);
                                setFptOtpError('');
                                try {
                                  const res = await api.fpt.verifyOtp(fptEmail, fptInputOtp);
                                  if (res.success && res.data) {
                                    setFptVerifiedData(res.data);
                                    // Lock runner info in Step 2
                                    setRunnerName(res.data.fullName);
                                    setEmail(res.data.email);
                                    setPhone(res.data.phone);
                                    setFptSimulatedEmailModal(null);
                                  } else {
                                    setFptOtpError(res.message || 'Mã OTP không đúng');
                                  }
                                } catch (e: any) {
                                  setFptOtpError(e?.message || 'Xác thực thất bại');
                                } finally {
                                  setFptIsSubmitting(false);
                                }
                              }}
                              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold uppercase text-xs tracking-wider cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Xác nhận & Giảm 20%</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {validationErrors.fpt && (
                        <span className="text-[11px] font-mono text-red-600 block">
                          ⚠ {validationErrors.fpt}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* B2B CORPORATE / DOANH NGHIỆP SPONSORSHIP SECTION */}
              {selectedCategory === 'b2b' && (
                <div className="mt-5 p-4 sm:p-5 bg-zinc-50 border-2 border-zinc-900 rounded-lg space-y-4 font-mono text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-zinc-900" />
                      <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-950">
                        CỔNG ĐĂNG KÝ DOANH NGHIỆP / ĐỐI TÁC B2B (XÁC THỰC MÃ NHÂN VIÊN & GIFT CODE CÁ NHÂN)
                      </h4>
                    </div>
                    <span className="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">
                      ƯU ĐÃI TỪ -20% ĐẾN 100%
                    </span>
                  </div>

                  {corporateVerifiedData ? (
                    /* CASE: STAFF CODE / PERSONAL GIFT CODE VERIFIED */
                    <div className="p-4 bg-emerald-50 border-2 border-emerald-600 rounded-lg space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          <div>
                            <span className="font-bold text-emerald-900 text-sm block">
                              ✓ XÁC THỰC NHÂN VIÊN DOANH NGHIỆP THÀNH CÔNG: {corporateVerifiedData.staffCode || corporateVerifiedData.code}
                            </span>
                            <span className="text-[11px] text-emerald-700">
                              Hợp đồng: <strong>#{corporateVerifiedData.contractCode}</strong> • Quyền lợi: <strong>{corporateVerifiedData.discountPercent === 100 ? 'MIỄN PHÍ 100% (TÀI TRỢ TRỌN GÓI)' : `Giảm -${corporateVerifiedData.discountPercent}%`}</strong>
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCorporateVerifiedData(null);
                            setCorporateGiftCodeInput('');
                          }}
                          className="px-3 py-1 bg-white border border-emerald-300 hover:border-emerald-600 text-emerald-800 rounded text-xs cursor-pointer font-bold"
                        >
                          Đổi mã nhân viên khác
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-emerald-200 text-[11px]">
                        <div>
                          <span className="text-zinc-500 block">Họ và tên nhân sự:</span>
                          <strong className="text-zinc-950 text-xs">{corporateVerifiedData.employeeName || 'CBNV ĐỐI TÁC'}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Mã nhân viên (Staff ID):</span>
                          <strong className="text-zinc-900 font-mono">{corporateVerifiedData.staffCode || corporateVerifiedData.code}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Phòng ban / Đơn vị:</span>
                          <strong className="text-zinc-900">{corporateVerifiedData.department || 'Văn phòng / Chi nhánh'}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Email công vụ:</span>
                          <strong className="text-zinc-900 truncate block">{corporateVerifiedData.workEmail || 'email@company.vn'}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Doanh nghiệp bảo trợ:</span>
                          <strong className="text-zinc-900">{corporateVerifiedData.companyName}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Hạn mức hợp đồng:</span>
                          <strong className="text-zinc-900">{corporateVerifiedData.usedSlots} / {corporateVerifiedData.totalSlots} VĐV</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Chính sách thanh toán:</span>
                          <strong className="text-zinc-900">{corporateVerifiedData.sponsorNote}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Hiệu lực hợp đồng:</span>
                          <strong className="text-zinc-900">{corporateVerifiedData.expiryDate}</strong>
                        </div>
                      </div>

                      <div className="p-3 bg-white border border-emerald-200 rounded text-[11px] text-emerald-900 space-y-1 font-sans leading-relaxed">
                        <div className="font-bold flex items-center gap-1.5 font-mono text-[11px]">
                          <ShieldAlert className="w-3.5 h-3.5 text-emerald-700" />
                          <span>QUY CHẾ BẢO HỘ QUYỀN LỢI NHÂN SỰ & CHỐNG GIAN LẬN (ANTI-CHEAT):</span>
                        </div>
                        <p>
                          Thông tin Họ tên, SĐT, Email và CCCD của VĐV ở Bước 2 đã được <strong>khóa cố định</strong> theo hồ sơ nhân sự của cán bộ <strong>{corporateVerifiedData.employeeName}</strong>. Chi phí vé được quyết toán theo Hợp đồng kinh tế #{corporateVerifiedData.contractCode} giữa BTC và {corporateVerifiedData.companyName}.
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* CASE: INPUT STAFF CODE OR PERSONAL GIFT CODE */
                    <div className="space-y-3">
                      <div className="p-3.5 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-700 leading-relaxed font-sans">
                        🛡️ <strong>Quy trình chống gian lận suất chạy Doanh nghiệp (Anti-Cheat):</strong> Để tránh việc người ngoài lợi dụng tên doanh nghiệp để lấy vé ưu đãi, hệ thống yêu cầu nhập <strong>Mã nhân viên (Staff ID)</strong> hoặc <strong>Mã Gift Code cá nhân (dùng 1 lần duy nhất)</strong> do Doanh nghiệp cấp. Khi xác thực thành công, thông tin VĐV ở Bước 2 sẽ được khóa cố định theo hồ sơ nhân sự được cấp suất.
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                          Nhập Mã Nhân Viên (Staff ID) hoặc Mã Gift Code Cá Nhân *
                        </label>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl">
                          <input
                            type="text"
                            value={corporateGiftCodeInput}
                            onChange={(e) => {
                              setCorporateGiftCodeInput(e.target.value.toUpperCase());
                              setCorporateError('');
                            }}
                            placeholder="Ví dụ: Mã nhân viên VCB-10829 hoặc Mã Gift Code GIFT-VCB-8819A..."
                            className="flex-1 p-2.5 bg-white border-2 border-zinc-300 rounded font-mono uppercase text-xs font-bold tracking-wider focus:border-zinc-900 outline-none"
                          />
                          <button
                            type="button"
                            disabled={corporateIsChecking || !corporateGiftCodeInput.trim()}
                            onClick={() => handleVerifyCorporateCode()}
                            className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs tracking-wider cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5 shrink-0"
                          >
                            {corporateIsChecking ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Đang xác thực...</span>
                              </>
                            ) : (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Xác thực nhân sự</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {corporateError && (
                        <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded text-[11px] font-bold flex items-start gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                          <span>{corporateError}</span>
                        </div>
                      )}

                      {/* Quick test badges for Employee & Personal Gift Code Anti-cheat */}
                      <div className="pt-2 border-t border-zinc-200">
                        <span className="text-[10px] text-zinc-500 uppercase font-bold block mb-1.5">
                          Dữ liệu mẫu để kiểm thử cơ chế chống gian lận (Anti-Cheat):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { code: 'VCB-10829', label: 'Mã NV: VCB-10829 (Nguyễn Văn Tuấn - Vietcombank • 100%)' },
                            { code: 'GIFT-VCB-8819A', label: 'Mã Gift cá nhân: GIFT-VCB-8819A (Nguyễn Văn Tuấn • 100%)' },
                            { code: 'BIDV-88231', label: 'Mã NV: BIDV-88231 (Lê Thị Thanh Hương - BIDV • 100%)' },
                            { code: 'MB-99120', label: 'Mã NV: MB-99120 (Phạm Quốc Dũng - MB Bank • 50%)' },
                            { code: 'VNPT-44210', label: 'Mã NV: VNPT-44210 (Đặng Hoàng Nam - VNPT • 20%)' },
                            { code: 'VCB-ALREADY-USED', label: 'Mã đã dùng: VCB-ALREADY-USED (Test lỗi chống dùng lại ⚠)' },
                          ].map((b) => (
                            <button
                              key={b.code}
                              type="button"
                              onClick={() => {
                                setCorporateGiftCodeInput(b.code);
                                handleVerifyCorporateCode(b.code);
                              }}
                              className={`px-2 py-1 border rounded text-[10px] font-mono cursor-pointer transition-colors ${
                                b.code === 'VCB-ALREADY-USED'
                                  ? 'bg-red-50 hover:bg-red-100 text-red-800 border-red-300 font-bold'
                                  : 'bg-white hover:bg-zinc-100 border-zinc-300 text-zinc-800'
                              }`}
                            >
                              {b.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {validationErrors.b2b && (
                        <span className="text-[11px] font-mono text-red-600 block">
                          ⚠ {validationErrors.b2b}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 1.2 Distance Selection (42K, 21K, 10K, 5K OR 1KM for Kun Kids) */}
            <div className="bg-white border border-zinc-300 rounded-lg p-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">
                <div>
                  <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                    B. CHỌN CỰ LY THI ĐẤU
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {isKun ? 'Cự ly đặc quyền dành riêng cho giải thiếu nhi Kun Marathon' : 'Mỗi cự ly có yêu cầu độ tuổi tối thiểu và thời gian cut-off (COT) nghiêm ngặt'}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase">
                  {isKun ? '1 CỰ LY DUY NHẤT' : '4 CỰ LY CHUẨN QUỐC TẾ'}
                </span>
              </div>

              {/* IF KUN MARATHON: DEDICATED 1KM BANNER */}
              {isKun ? (
                <div className="p-5 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-400 rounded-lg space-y-4 font-mono">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 pb-3">
                    <div className="flex items-center gap-2">
                      <Baby className="w-5 h-5 text-amber-700" />
                      <span className="font-bold text-amber-950 uppercase text-xs tracking-wider">
                        ĐƯỜNG CHẠY NHÍ KUN MARATHON (DUY NHẤT 1KM)
                      </span>
                    </div>
                    <span className="text-xs bg-amber-500 text-white font-black px-3 py-1 rounded shadow-xs">
                      GIÁ VÉ: 0 VNĐ (MIỄN PHÍ 100%)
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-amber-300 shadow-xs">
                    <div>
                      <div className="text-2xl sm:text-3xl font-black text-zinc-950 font-mono flex items-center gap-2">
                        <span>1KM - KUN MARATHON KIDS 2026</span>
                        <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-300">
                          MIỄN PHÍ
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 mt-1 font-sans">
                        Cung đường chạy phao hơi và chướng ngại vật mềm an toàn dọc bờ biển dành riêng cho các bé 6-10 tuổi (Sinh năm 2016 - 2020).
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-3 text-[11px] text-zinc-700">
                        <span>Giờ xuất phát: <strong>07:00 Sáng (Thứ Bảy 22/08)</strong></span>
                        <span>•</span>
                        <span>Độ tuổi: <strong>6 - 10 tuổi</strong></span>
                        <span>•</span>
                        <span>Đơn vị tài trợ: <strong>Thương hiệu Lof Kun</strong></span>
                      </div>
                    </div>
                    <div className="shrink-0">
                      <div className="px-3.5 py-2 bg-emerald-600 text-white rounded text-center font-bold text-xs">
                        ✓ Suất chạy 0 VNĐ đã sẵn sàng
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    💡 <strong>Lưu ý:</strong> Toàn bộ chi phí vé và gói Racekit VĐV nhí được tài trợ miễn phí 100%. Phụ huynh/Người giám hộ sẽ hoàn tất thông tin đăng ký cho bé ở <strong>Bước 2</strong>.
                  </p>
                </div>
              ) : (
                /* REGULAR 4 ADULT DISTANCES */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      distance: '42KM',
                      name: 'Full Marathon',
                      priceOriginal: '990.000',
                      priceNum: 990000,
                      start: '03:00 Sáng',
                      cot: '6 giờ 30 phút',
                      age: '18 tuổi trở lên',
                      badge: 'HOT / CHALLENGE',
                      highlight: true,
                      benefits: [
                        'Áo Singlet thi đấu chính thức',
                        'Áo Finisher 42KM danh giá',
                        'Huy chương kim loại nguyên khối',
                        'Chip đo thời gian chuẩn AIMS',
                        'Bảo hiểm tai nạn thể thao PVI',
                        'Trạm tiếp nước, điện giải, chuối, gel',
                      ],
                    },
                    {
                      distance: '21KM',
                      name: 'Half Marathon',
                      priceOriginal: '890.000',
                      priceNum: 890000,
                      start: '04:00 Sáng',
                      cot: '3 giờ 30 phút',
                      age: '16 tuổi trở lên',
                      badge: 'POPULAR',
                      benefits: [
                        'Áo Singlet thi đấu chính thức',
                        'Áo Finisher 21KM hoàn thành',
                        'Huy chương hoàn thành cự ly',
                        'Chip đo thời gian AIMS',
                        'Bảo hiểm tai nạn thể thao PVI',
                        'Tiếp tế đường chạy tiêu chuẩn',
                      ],
                    },
                    {
                      distance: '10KM',
                      name: 'Trải Nghiệm',
                      priceOriginal: '680.000',
                      priceNum: 680000,
                      start: '05:00 Sáng',
                      cot: '2 giờ 00 phút',
                      age: '10 tuổi trở lên',
                      benefits: [
                        'Áo T-shirt thi đấu thoáng khí',
                        'Huy chương hoàn thành 10KM',
                        'Chip đo thời gian AIMS',
                        'Bảo hiểm tai nạn thể thao',
                        'Nước uống & điện giải',
                      ],
                    },
                    {
                      distance: '5KM',
                      name: 'Phong Trào / Gia Đình',
                      priceOriginal: '480.000',
                      priceNum: 480000,
                      start: '05:30 Sáng',
                      cot: '1 giờ 15 phút',
                      age: '6 tuổi trở lên',
                      benefits: [
                        'Áo T-shirt thể thao chính thức',
                        'Huy chương hoàn thành 5KM',
                        'Chip đo thời gian AIMS',
                        'Bảo hiểm thể thao cơ bản',
                        'Tiếp tế đường chạy',
                      ],
                    },
                  ].map((item) => {
                    const isSelected = selectedDistance === item.distance;
                    const itemDiscounted = Math.round(item.priceNum * (1 - discountRate));

                    return (
                      <div
                        key={item.distance}
                        onClick={() => setSelectedDistance(item.distance)}
                        className={`border rounded-lg p-4 flex flex-col justify-between transition-all cursor-pointer relative ${
                          isSelected
                            ? 'border-2 border-zinc-900 bg-white shadow-lg ring-2 ring-zinc-900/20'
                            : 'border-zinc-300 bg-zinc-50/50 hover:bg-white hover:border-zinc-500'
                        }`}
                      >
                        {item.badge && (
                          <div className="absolute -top-2.5 right-3 bg-zinc-900 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            {item.badge}
                          </div>
                        )}

                        <div>
                          <div className="flex items-center justify-between pb-2 border-b border-zinc-200">
                            <div>
                              <span className="font-mono text-2xl font-black text-zinc-950 block">
                                {item.distance}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-500 uppercase">
                                {item.name}
                              </span>
                            </div>
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold text-xs ${
                              isSelected ? 'bg-zinc-900 border-zinc-900 text-white' : 'border-zinc-400 bg-white text-transparent'
                            }`}>
                              ✓
                            </div>
                          </div>

                          {/* Price display with discount calculation */}
                          <div className="py-3">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-xl font-black text-zinc-950">
                                {itemDiscounted.toLocaleString('vi-VN')}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-500 uppercase">vnđ</span>
                            </div>
                            {discountRate > 0 && (
                              <div className="flex items-center gap-2 mt-0.5 text-[10px] font-mono">
                                <span className="line-through text-zinc-400">
                                  {item.priceOriginal} đ
                                </span>
                                <span className="bg-emerald-100 text-emerald-800 font-bold px-1 rounded">
                                  Tiết kiệm {Math.round(discountRate * 100)}%
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Specs */}
                          <div className="space-y-1.5 text-[11px] font-mono text-zinc-600 bg-zinc-100/70 p-2 rounded mb-3">
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Xuất phát:</span>
                              <span className="font-bold text-zinc-900">{item.start}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Giới hạn COT:</span>
                              <span className="font-bold text-zinc-900">{item.cot}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Độ tuổi tối thiểu:</span>
                              <span className="font-bold text-zinc-900">{item.age}</span>
                            </div>
                          </div>

                          {/* Benefits list */}
                          <div className="space-y-1 text-[11px] text-zinc-600">
                            {item.benefits.map((b, idx) => (
                              <div key={idx} className="flex items-start gap-1.5">
                                <Check className="w-3.5 h-3.5 text-zinc-800 shrink-0 mt-0.5" />
                                <span className="leading-tight">{b}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-zinc-200">
                          <button
                            type="button"
                            className={`w-full py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-zinc-900 text-white'
                                : 'bg-white border border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                            }`}
                          >
                            {isSelected ? '✓ Đang chọn cự ly này' : 'Chọn cự ly này'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Step Actions */}
            <div className="flex items-center justify-between p-4 bg-white border border-zinc-300 rounded-lg">
              <button
                type="button"
                onClick={onBackToHome}
                className="px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer"
              >
                ← Quay lại trang giải
              </button>

              <div className="flex items-center gap-3">
                <div className="text-right font-mono">
                  <span className="text-[10px] text-zinc-500 uppercase block">Tạm tính bước 1:</span>
                  <span className="text-base font-bold text-zinc-950">
                    {discountedTicketPrice.toLocaleString('vi-VN')} VNĐ
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleQuickAutofill}
                  className="px-2.5 py-2 border border-zinc-300 hover:border-zinc-500 bg-white text-zinc-500 hover:text-black font-mono text-xs rounded transition-colors cursor-pointer flex items-center gap-1"
                  title="Điền dữ liệu mẫu"
                >
                  <Zap className="w-3 h-3 text-zinc-500" />
                  <span>Test fill</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <span>Tiếp tục: Nhập thông tin VĐV</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================= STEP 2: THÔNG TIN VẬN ĐỘNG VIÊN & SIZE ÁO ================= */}
        {currentStep === 2 && (
          <div className="space-y-6">

            {/* Live Mini-BIB Preview Graphic */}
            <div className="bg-white border-2 border-zinc-800 rounded-lg p-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">
                <div>
                  <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                    A. MÔ HÌNH SỐ ĐEO BIB THI ĐẤU (PREVIEW THỜI GIAN THỰC)
                  </h3>
                  <p className="text-xs text-zinc-500">
                    BIB sẽ được in tên tùy chọn (BIB Name) và hiển thị thông tin cự ly, giới tính, size áo thi đấu
                  </p>
                </div>
                <span className="text-[10px] font-mono bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded font-bold text-zinc-700">
                  CHÍP TIMING AIMS
                </span>
              </div>

              {/* Graphical Wireframe BIB Card */}
              <div className="max-w-md mx-auto bg-zinc-50 border-2 border-zinc-900 rounded-lg p-4 shadow-md font-mono relative overflow-hidden">
                {/* BIB Top Header */}
                <div className="flex items-center justify-between border-b border-zinc-300 pb-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-zinc-900 text-white text-[10px] font-black flex items-center justify-center">
                      VM
                    </span>
                    <span className="text-[11px] font-black tracking-tight uppercase">
                      VNEXPRESS MARATHON {currentCity.name} 2026
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-zinc-500">
                    {currentCity.date}
                  </span>
                </div>

                {/* Big BIB Number & Distance Tag */}
                <div className="py-2 text-center relative">
                  <div className="text-4xl sm:text-5xl font-black tracking-widest text-zinc-950 font-mono">
                    {isKun ? (
                      <>KUN-<span>KIDS</span></>
                    ) : (selectedVipBib && bibSelectionMode === 'vip') ? (
                      <span className="text-zinc-950 font-black">{selectedVipBib}</span>
                    ) : (favoriteBibInput && bibSelectionMode === 'favorite') ? (
                      <>{getDistanceBibPrefix(selectedDistance)}<span>{favoriteBibInput}</span></>
                    ) : (
                      <span className="text-zinc-900 tracking-wider">
                        {getDistanceBibPrefix(selectedDistance)} <span className="text-zinc-400 font-light">• • • •</span>
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex flex-col items-center justify-center gap-1">
                    <span className="px-3 py-1 bg-zinc-900 text-white text-xs font-bold rounded uppercase tracking-wider">
                      {isKun ? '1KM KUN MARATHON' : selectedDistance}
                    </span>
                    {!isKun && (
                      <span className="text-[10px] text-zinc-500 font-mono italic">
                        {selectedVipBib && bibSelectionMode === 'vip'
                          ? `(Đã chọn số VIP: ${selectedVipBib})`
                          : (bibSelectionMode === 'favorite' && favoriteBibInput)
                          ? `(Đã chọn 4 số yêu thích: ${getDistanceBibPrefix(selectedDistance)}${favoriteBibInput})`
                          : '(Số ngẫu nhiên do BTC tự động cấp khi chốt danh sách - có thể chọn số VIP tại Bước 3)'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Runner Name printed on BIB (strictly bibCustomName as requested) */}
                <div className="mt-2 pt-2 border-t border-zinc-300 text-center">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest">
                    {isKun ? 'TÊN IN TRÊN BIB CỦA BÉ (TỐI ĐA 10 KÝ TỰ):' : 'TÊN IN TRÊN BIB (TỐI ĐA 16 KÝ TỰ):'}
                  </div>
                  <div className="text-lg font-black uppercase tracking-wider text-zinc-900 mt-0.5 min-h-[28px] flex items-center justify-center">
                    {isKun ? (
                      kunKidBibName.trim() ? (
                        kunKidBibName.toUpperCase()
                      ) : (
                        <span className="text-zinc-400 font-normal italic text-xs">TÊN TRÊN BIB CỦA BÉ</span>
                      )
                    ) : bibCustomName.trim() ? (
                      <span>{bibCustomName.toUpperCase()}</span>
                    ) : (
                      <span className="text-zinc-400 font-normal italic text-xs tracking-normal">
                        TÊN TRÊN BIB (CHƯA NHẬP)
                      </span>
                    )}
                  </div>
                </div>

                {/* Size áo và Giới tính trên BIB (Yêu cầu 4) */}
                <div className="mt-2 pt-2 border-t border-zinc-300 flex items-center justify-between px-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">GIỚI TÍNH:</span>
                    <span className="px-2 py-0.5 bg-zinc-200 border border-zinc-400 rounded font-black text-zinc-900 text-xs">
                      {isKun ? (kunKidGender ? (kunKidGender === 'M' ? 'NAM' : 'NỮ') : '--') : (gender ? (gender === 'M' ? 'NAM' : 'NỮ') : '--')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">SIZE ÁO:</span>
                    <span className="px-2.5 py-0.5 bg-zinc-900 text-white rounded font-black text-xs">
                      {isKun
                        ? (kunKidShirtSize ? kunKidShirtSize.replace('SIZE_', '') : '--')
                        : (shirtSize ? `${shirtSize}${shirtType === 'singlet' ? ' (SINGLET)' : ''}` : '--')}
                    </span>
                  </div>
                </div>

                {/* Bottom Barcode wireframe */}
                <div className="mt-3 pt-2 border-t border-dashed border-zinc-300 flex items-center justify-between text-[9px] text-zinc-500">
                  <span>{isKun ? 'CHIP ID: KUN-KIDS-2026-1KM' : `CHIP ID: AIMS-VM26-${selectedDistance}`}</span>
                  <span>{isKun ? 'KHU VỰC: QUẢNG TRƯỜNG 2/4 // ĐÍCH ĐẾN AN TOÀN' : 'TIMING POINT: START/KM10/KM21/KM30/FINISH'}</span>
                </div>
              </div>
            </div>

            {/* Runner Personal Info Form */}
            {isKun ? (
              /* ================= KUN MARATHON: FORM PHỤ HUYNH & BÉ ================= */
              <div className="space-y-5">
                {/* Part 1: Thông tin Phụ huynh / Giám hộ đại diện */}
                <div className="bg-white border border-zinc-300 rounded-lg p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-amber-500 text-white rounded flex items-center justify-center text-xs font-bold font-mono">
                        1
                      </div>
                      <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                        B1. THÔNG TIN PHỤ HUYNH / NGƯỜI GIÁM HỘ ĐẠI DIỆN
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded uppercase font-bold">
                      BẮT BUỘC TRÊN 18 TUỔI
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 font-mono">
                    * Theo điều lệ Kun Marathon, phụ huynh hoặc người giám hộ hợp pháp chịu trách nhiệm đăng ký, nhận race-kit và giám sát bé tại sự kiện.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Parent Name */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Họ và Tên Phụ Huynh / Giám Hộ *
                      </label>
                      <input
                        type="text"
                        required
                        value={kunParentName}
                        onChange={(e) => {
                          setKunParentName(e.target.value.toUpperCase());
                          setEmergencyName(e.target.value.toUpperCase());
                        }}
                        placeholder="VÍ DỤ: TRẦN VĂN B"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      {validationErrors.kunParentName && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.kunParentName}
                        </span>
                      )}
                    </div>

                    {/* Relationship */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Mối quan hệ với bé *
                      </label>
                      <select
                        value={kunParentRelationship}
                        onChange={(e) => setKunParentRelationship(e.target.value)}
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                      >
                        <option value="Bố / Cha">Bố / Cha</option>
                        <option value="Mẹ">Mẹ</option>
                        <option value="Anh / Chị ruột">Anh / Chị ruột</option>
                        <option value="Ông / Bà">Ông / Bà</option>
                        <option value="Người giám hộ hợp pháp">Người giám hộ hợp pháp</option>
                      </select>
                    </div>

                    {/* Parent ID card */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Số CCCD / Hộ chiếu Phụ Huynh *
                      </label>
                      <input
                        type="text"
                        required
                        value={kunParentIdCard}
                        onChange={(e) => {
                          setKunParentIdCard(e.target.value.trim());
                          setIdCardNumber(e.target.value.trim());
                        }}
                        placeholder="12 số CCCD của phụ huynh"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      {validationErrors.kunParentIdCard && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.kunParentIdCard}
                        </span>
                      )}
                    </div>

                    {/* Parent Phone */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Số điện thoại phụ huynh *
                      </label>
                      <input
                        type="tel"
                        required
                        value={kunParentPhone}
                        onChange={(e) => {
                          setKunParentPhone(e.target.value);
                          setPhone(e.target.value);
                          setEmergencyPhone(e.target.value);
                        }}
                        placeholder="0912 345 678"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      {validationErrors.kunParentPhone && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.kunParentPhone}
                        </span>
                      )}
                    </div>

                    {/* Parent Email */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Email nhận vé điện tử & QR Check-in Expo *
                      </label>
                      <input
                        type="email"
                        required
                        value={kunParentEmail}
                        onChange={(e) => {
                          setKunParentEmail(e.target.value);
                          setEmail(e.target.value);
                        }}
                        placeholder="phuhuynh@email.com"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      {validationErrors.kunParentEmail && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.kunParentEmail}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Part 2: Thông tin VĐV Nhí */}
                <div className="bg-white border-2 border-amber-400 rounded-lg p-5 space-y-4 relative">
                  <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-amber-500 text-white rounded flex items-center justify-center text-xs font-bold font-mono">
                        2
                      </div>
                      <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-950 flex items-center gap-1.5">
                        <Baby className="w-4 h-4 text-amber-600" />
                        <span>B2. THÔNG TIN VẬN ĐỘNG VIÊN NHÍ (KUN RUNNER)</span>
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono bg-zinc-900 text-white px-2 py-0.5 rounded uppercase font-bold">
                      CỰ LY DUY NHẤT: 1KM (MIỄN PHÍ)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Kid Name */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Họ và Tên của bé (in hoa) *
                      </label>
                      <input
                        type="text"
                        required
                        value={kunKidName}
                        onChange={(e) => {
                          setKunKidName(e.target.value.toUpperCase());
                          setRunnerName(e.target.value.toUpperCase());
                        }}
                        placeholder="VÍ DỤ: TRẦN BẢO AN"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      {validationErrors.kunKidName && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.kunKidName}
                        </span>
                      )}
                    </div>

                    {/* Kid Gender */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Giới tính của bé *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setKunKidGender('M');
                            setGender('M');
                          }}
                          className={`py-2.5 border rounded font-mono text-xs font-bold transition-colors cursor-pointer ${
                            kunKidGender === 'M'
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-300 hover:bg-zinc-100'
                          }`}
                        >
                          Bé Trai (Boy)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setKunKidGender('F');
                            setGender('F');
                          }}
                          className={`py-2.5 border rounded font-mono text-xs font-bold transition-colors cursor-pointer ${
                            kunKidGender === 'F'
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-300 hover:bg-zinc-100'
                          }`}
                        >
                          Bé Gái (Girl)
                        </button>
                      </div>
                    </div>

                    {/* Kid Date of Birth */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Ngày tháng năm sinh của bé *
                      </label>
                      <input
                        type="date"
                        required
                        value={kunKidDob}
                        min="2016-01-01"
                        max="2020-12-31"
                        onChange={(e) => {
                          setKunKidDob(e.target.value);
                          setDateOfBirth(e.target.value);
                        }}
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                        * Dành cho bé từ 6 - 10 tuổi (sinh năm 2016 - 2020)
                      </span>
                      {validationErrors.kunKidDob && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.kunKidDob}
                        </span>
                      )}
                    </div>

                    {/* Kid BIB Name */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                        Tên / Biệt danh in trên BIB của bé *
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        value={kunKidBibName}
                        onChange={(e) => {
                          const val = e.target.value.toUpperCase();
                          setKunKidBibName(val);
                          setBibCustomName(val);
                        }}
                        placeholder="VÍ DỤ: BÉ TÔM, BẢO AN"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                        Tối đa 10 ký tự, in nổi bật trên số BIB kỷ niệm của bé
                      </span>
                    </div>

                    {/* Kid Shirt Size */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1.5">
                        Kích cỡ áo chạy bộ Lof Kun Kids tài trợ *
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                        {[
                          { size: 'SIZE 6', desc: '18 - 22 kg (6-7 tuổi)' },
                          { size: 'SIZE 8', desc: '23 - 28 kg (7-8 tuổi)' },
                          { size: 'SIZE 10', desc: '29 - 35 kg (8-9 tuổi)' },
                          { size: 'SIZE 12', desc: '36 - 42 kg (9-10 tuổi)' },
                        ].map((sz) => (
                          <button
                            key={sz.size}
                            type="button"
                            onClick={() => {
                              setKunKidShirtSize(sz.size);
                              setShirtSize(sz.size);
                            }}
                            className={`p-3 border rounded text-left transition-all cursor-pointer ${
                              kunKidShirtSize === sz.size
                                ? 'bg-amber-500 text-white border-amber-600 font-bold shadow-xs'
                                : 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                            }`}
                          >
                            <div className="font-bold text-sm">{sz.size}</div>
                            <div className={`text-[10px] ${kunKidShirtSize === sz.size ? 'text-amber-100' : 'text-zinc-500'}`}>
                              {sz.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* ================= TIÊU CHUẨN / FPT / NHÓM: FORM VĐV NGƯỜI LỚN ================= */
              <div className="bg-white border border-zinc-300 rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                      B. THÔNG TIN ĐỊNH DANH VẬN ĐỘNG VIÊN
                    </h3>
                    {fptVerifiedData && (
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded text-[10px] font-mono font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>FPT ANTI-CHEAT: KHÓA THÔNG TIN THEO EMAIL CÔNG VỤ</span>
                      </span>
                    )}
                    {corporateVerifiedData && (
                      <span className="px-2 py-0.5 bg-sky-100 text-sky-800 border border-sky-300 rounded text-[10px] font-mono font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>B2B ANTI-CHEAT: KHÓA THEO HỒ SƠ NHÂN SỰ {corporateVerifiedData.companyName.toUpperCase()}</span>
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase">
                    BẮT BUỘC CHÍNH XÁC VỚI CCCD
                  </span>
                </div>

                {fptVerifiedData && (
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded text-xs font-mono text-emerald-900 flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Hồ sơ VĐV được liên kết bảo mật với tài khoản nhân sự FPT:</strong> Họ tên, Email công vụ và SĐT đã được kiểm tra OTP chống gian lận suất chạy ưu đãi.
                    </div>
                  </div>
                )}

                {corporateVerifiedData && (
                  <div className="p-3 bg-sky-50/70 border border-sky-200 rounded text-xs font-mono text-sky-900 flex items-start gap-2">
                    <Building className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Hồ sơ VĐV đã được xác thực bảo mật theo hồ sơ nhân sự {corporateVerifiedData.companyName}:</strong> Họ tên ({corporateVerifiedData.employeeName}), Mã NV ({corporateVerifiedData.staffCode || corporateVerifiedData.code}), Email ({corporateVerifiedData.workEmail}) và SĐT được khóa cố định theo Hợp đồng tài trợ Doanh nghiệp để chống gian lận/chuyển nhượng suất chạy.
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Họ và tên (Ảnh 1) */}
                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1">
                        HỌ VÀ TÊN *
                        <span className="text-zinc-400 cursor-help" title="Nhập họ và tên đầy đủ theo CCCD">(?)</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      readOnly={Boolean(fptVerifiedData || corporateVerifiedData)}
                      value={runnerName}
                      onChange={(e) => setRunnerName(e.target.value.toUpperCase())}
                      placeholder="VD: NGUYỄN VĂN A"
                      className={`w-full p-2.5 border rounded font-mono text-xs uppercase outline-none ${
                        Boolean(fptVerifiedData || corporateVerifiedData)
                          ? 'bg-zinc-100 border-zinc-300 text-zinc-700 cursor-not-allowed font-bold'
                          : 'bg-zinc-50 border-zinc-300 focus:bg-white focus:border-zinc-900'
                      }`}
                    />
                    {validationErrors.runnerName && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.runnerName}
                      </span>
                    )}
                  </div>

                  {/* Tên trên BIB (Ảnh 1) */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1">
                        <span>TÊN TRÊN BIB *</span>
                        <span className="text-zinc-400 cursor-help" title="In nổi bật trên số BIB thi đấu cá nhân">(?)</span>
                      </label>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {bibCustomName.length}/16 ký tự
                      </span>
                    </div>
                    <input
                      type="text"
                      maxLength={16}
                      value={bibCustomName}
                      onChange={(e) => setBibCustomName(e.target.value.toUpperCase())}
                      placeholder="VD: NGUYỄN VĂN A hoặc VĂN A (Tối đa 16 ký tự)"
                      className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                    />
                    <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                      In nổi bật trên số BIB thi đấu cá nhân
                    </span>
                  </div>

                  {/* Email liên hệ (Ảnh 1) */}
                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>EMAIL LIÊN HỆ *</span>
                      <span className="text-zinc-400 cursor-help" title="Nhận QR check-in Expo và thông báo đường chạy">(?)</span>
                    </label>
                    <input
                      type="email"
                      required
                      readOnly={Boolean(fptVerifiedData || corporateVerifiedData)}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="VD: email@vi-du.com"
                      className={`w-full p-2.5 border rounded font-mono text-xs outline-none ${
                        Boolean(fptVerifiedData || corporateVerifiedData)
                          ? 'bg-zinc-100 border-zinc-300 text-zinc-700 cursor-not-allowed font-bold'
                          : 'bg-zinc-50 border-zinc-300 focus:bg-white focus:border-zinc-900'
                      }`}
                    />
                    {validationErrors.email && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.email}
                      </span>
                    )}
                  </div>

                  {/* Số CCCD / Hộ chiếu (Ảnh 1) */}
                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>SỐ CCCD / HỘ CHIẾU *</span>
                      <span className="text-zinc-400 cursor-help" title="Bắt buộc đối chiếu khi nhận racekit tại Expo">(?)</span>
                    </label>
                    <input
                      type="text"
                      required
                      readOnly={Boolean(corporateVerifiedData?.idCard)}
                      value={idCardNumber}
                      onChange={(e) => setIdCardNumber(e.target.value.trim())}
                      placeholder="VD: 034090001195"
                      className={`w-full p-2.5 border rounded font-mono text-xs outline-none ${
                        corporateVerifiedData?.idCard
                          ? 'bg-zinc-100 border-zinc-300 text-zinc-700 cursor-not-allowed font-bold'
                          : 'bg-zinc-50 border-zinc-300 focus:bg-white focus:border-zinc-900'
                      }`}
                    />
                    {validationErrors.idCardNumber && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.idCardNumber}
                      </span>
                    )}
                  </div>

                  {/* Số điện thoại (Ảnh 1) */}
                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>SỐ ĐIỆN THOẠI *</span>
                      <span className="text-zinc-400 cursor-help" title="Số điện thoại nhận SMS cập nhật thời tiết & COT">(?)</span>
                    </label>
                    <input
                      type="tel"
                      required
                      readOnly={Boolean(fptVerifiedData || corporateVerifiedData)}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="VD: 0987654321"
                      className={`w-full p-2.5 border rounded font-mono text-xs outline-none ${
                        Boolean(fptVerifiedData || corporateVerifiedData)
                          ? 'bg-zinc-100 border-zinc-300 text-zinc-700 cursor-not-allowed font-bold'
                          : 'bg-zinc-50 border-zinc-300 focus:bg-white focus:border-zinc-900'
                      }`}
                    />
                    {validationErrors.phone && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.phone}
                      </span>
                    )}
                  </div>

                  {/* Giới tính (Ảnh 1) */}
                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>GIỚI TÍNH *</span>
                      <span className="text-zinc-400 cursor-help" title="Căn cứ để xếp hạng theo giới tính">(?)</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setGender('M');
                          if (validationErrors.gender) setValidationErrors((prev) => ({ ...prev, gender: '' }));
                        }}
                        className={`py-2.5 border rounded font-mono text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                          gender === 'M'
                            ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs'
                            : 'bg-white text-zinc-700 border-zinc-300 hover:bg-zinc-100'
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${gender === 'M' ? 'border-white bg-white' : 'border-zinc-400'}`}>
                          {gender === 'M' && <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />}
                        </span>
                        <span>Nam</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setGender('F');
                          if (validationErrors.gender) setValidationErrors((prev) => ({ ...prev, gender: '' }));
                        }}
                        className={`py-2.5 border rounded font-mono text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                          gender === 'F'
                            ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs'
                            : 'bg-white text-zinc-700 border-zinc-300 hover:bg-zinc-100'
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${gender === 'F' ? 'border-white bg-white' : 'border-zinc-400'}`}>
                          {gender === 'F' && <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />}
                        </span>
                        <span>Nữ</span>
                      </button>
                    </div>
                    {validationErrors.gender && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.gender}
                      </span>
                    )}
                  </div>
                </div>

                {/* Kiểu dáng & Size áo thi đấu (Ảnh bảng size mới) */}
                <div className="pt-2 border-t border-zinc-200 space-y-3 font-mono">
                  
                  {/* LỰA CHỌN KIỂU ÁO THI ĐẤU (SINGLET CHỈ CHO 21KM & 42KM) */}
                  {(selectedDistance === '21KM' || selectedDistance === '42KM') ? (
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-bold text-zinc-800 uppercase flex items-center gap-1">
                          <span>KIỂU DÁNG ÁO THI ĐẤU (RACE SHIRT) *</span>
                          <span className="text-zinc-400 cursor-help" title="Cự ly 21KM và 42KM được chọn Singlet hoặc T-Shirt">(?)</span>
                        </label>
                        <span className="text-[10px] text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-300 font-bold">
                          Đặc quyền cự ly {selectedDistance}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setShirtType('singlet');
                            if (validationErrors.shirtType) setValidationErrors((prev) => ({ ...prev, shirtType: '' }));
                          }}
                          className={`p-3 border rounded-lg flex items-center justify-between transition-all cursor-pointer ${
                            shirtType === 'singlet'
                              ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs'
                              : 'border-zinc-300 bg-white hover:border-zinc-400'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${shirtType === 'singlet' ? 'border-zinc-900 bg-zinc-900' : 'border-zinc-400'}`}>
                              {shirtType === 'singlet' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            <div className="text-left">
                              <span className="font-bold text-zinc-900 block">Áo Singlet (Ba lỗ)</span>
                              <span className="text-[10px] text-zinc-500">Tối ưu tốc độ, thoáng khí tối đa</span>
                            </div>
                          </div>
                          <span className="text-base">🎽</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShirtType('tshirt');
                            if (validationErrors.shirtType) setValidationErrors((prev) => ({ ...prev, shirtType: '' }));
                          }}
                          className={`p-3 border rounded-lg flex items-center justify-between transition-all cursor-pointer ${
                            shirtType === 'tshirt'
                              ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs'
                              : 'border-zinc-300 bg-white hover:border-zinc-400'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${shirtType === 'tshirt' ? 'border-zinc-900 bg-zinc-900' : 'border-zinc-400'}`}>
                              {shirtType === 'tshirt' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            <div className="text-left">
                              <span className="font-bold text-zinc-900 block">Áo T-Shirt (Có tay)</span>
                              <span className="text-[10px] text-zinc-500">Cổ tròn, chống nắng bắp tay</span>
                            </div>
                          </div>
                          <span className="text-base">👕</span>
                        </button>
                      </div>
                      {validationErrors.shirtType && (
                        <span className="text-[11px] font-mono text-red-600 block mt-1">
                          {validationErrors.shirtType}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="p-2.5 bg-zinc-50 border border-zinc-200 rounded text-xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">👕</span>
                        <div>
                          <span className="font-bold text-zinc-900">Loại áo thi đấu: Áo T-Shirt cộc tay chính thức</span>
                          <span className="block text-[10px] text-zinc-500">
                            * Áo Singlet chuyên nghiệp chỉ áp dụng cho cự ly 21KM và 42KM
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] bg-zinc-200 px-2 py-0.5 rounded font-bold text-zinc-700">MẶC ĐỊNH</span>
                    </div>
                  )}

                  {/* SIZE ÁO THI ĐẤU (2XS ĐẾN 2XL) */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-zinc-800 uppercase flex items-center gap-1">
                        <span>SIZE ÁO THI ĐẤU *</span>
                        <span className="text-zinc-400 cursor-help" title="Kích cỡ áo chạy bộ chính thức">(?)</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowSizeChart(!showSizeChart)}
                        className="text-xs underline hover:text-black text-zinc-700 cursor-pointer flex items-center gap-1"
                      >
                        <Shirt className="w-3.5 h-3.5" />
                        <span>{showSizeChart ? 'Đóng bảng size áo' : 'Bảng kích thước áo thi đấu'}</span>
                      </button>
                    </div>

                    {/* BẢNG SIZE CHUẨN THỰC TẾ THEO ẢNH USER */}
                    {showSizeChart && (
                      <div className="p-3 mb-3 bg-zinc-50 border border-zinc-300 rounded text-xs space-y-2 animate-in fade-in">
                        <div className="font-bold uppercase text-zinc-900 flex items-center justify-between">
                          <span>BẢNG KÍCH THƯỚC ÁO THI ĐẤU (NAM & NỮ)</span>
                          <span className="text-[10px] text-zinc-500">Đơn vị: CM</span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-center border-collapse border border-zinc-300 text-[11px]">
                            <thead>
                              <tr className="bg-zinc-200 text-zinc-900">
                                <th className="p-1.5 border border-zinc-300 text-left" colSpan={2}>Phân loại</th>
                                <th className="p-1.5 border border-zinc-300">2XS</th>
                                <th className="p-1.5 border border-zinc-300">XS</th>
                                <th className="p-1.5 border border-zinc-300">S</th>
                                <th className="p-1.5 border border-zinc-300">M</th>
                                <th className="p-1.5 border border-zinc-300">L</th>
                                <th className="p-1.5 border border-zinc-300">XL</th>
                                <th className="p-1.5 border border-zinc-300">2XL</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="p-1.5 border border-zinc-300 font-bold text-left bg-zinc-100" rowSpan={2}>Nam</td>
                                <td className="p-1.5 border border-zinc-300 text-left">Chiều rộng (cm)</td>
                                <td className="p-1.5 border border-zinc-300">40.7</td>
                                <td className="p-1.5 border border-zinc-300">43</td>
                                <td className="p-1.5 border border-zinc-300">45.7</td>
                                <td className="p-1.5 border border-zinc-300">48.2</td>
                                <td className="p-1.5 border border-zinc-300">50.8</td>
                                <td className="p-1.5 border border-zinc-300">53.3</td>
                                <td className="p-1.5 border border-zinc-300">55.9</td>
                              </tr>
                              <tr>
                                <td className="p-1.5 border border-zinc-300 text-left">Chiều dài (cm)</td>
                                <td className="p-1.5 border border-zinc-300">58.5</td>
                                <td className="p-1.5 border border-zinc-300">61</td>
                                <td className="p-1.5 border border-zinc-300">63.5</td>
                                <td className="p-1.5 border border-zinc-300">66</td>
                                <td className="p-1.5 border border-zinc-300">68.5</td>
                                <td className="p-1.5 border border-zinc-300">71</td>
                                <td className="p-1.5 border border-zinc-300">73.6</td>
                              </tr>
                              <tr className="bg-zinc-50/70">
                                <td className="p-1.5 border border-zinc-300 font-bold text-left bg-zinc-100" rowSpan={2}>Nữ</td>
                                <td className="p-1.5 border border-zinc-300 text-left">Chiều rộng (cm)</td>
                                <td className="p-1.5 border border-zinc-300">40</td>
                                <td className="p-1.5 border border-zinc-300">42.5</td>
                                <td className="p-1.5 border border-zinc-300">45</td>
                                <td className="p-1.5 border border-zinc-300">47.5</td>
                                <td className="p-1.5 border border-zinc-300">50</td>
                                <td className="p-1.5 border border-zinc-300">52.5</td>
                                <td className="p-1.5 border border-zinc-300">55</td>
                              </tr>
                              <tr className="bg-zinc-50/70">
                                <td className="p-1.5 border border-zinc-300 text-left">Chiều dài (cm)</td>
                                <td className="p-1.5 border border-zinc-300">56</td>
                                <td className="p-1.5 border border-zinc-300">58.5</td>
                                <td className="p-1.5 border border-zinc-300">61</td>
                                <td className="p-1.5 border border-zinc-300">63.5</td>
                                <td className="p-1.5 border border-zinc-300">66</td>
                                <td className="p-1.5 border border-zinc-300">68.5</td>
                                <td className="p-1.5 border border-zinc-300">71</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-xs">
                      {['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL'].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => {
                            setShirtSize(sz);
                            if (validationErrors.shirtSize) setValidationErrors((prev) => ({ ...prev, shirtSize: '' }));
                          }}
                          className={`py-2.5 sm:py-3 border rounded font-bold transition-all cursor-pointer text-center ${
                            shirtSize === sz
                              ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm'
                              : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100 hover:border-zinc-400'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                    {validationErrors.shirtSize && (
                      <span className="text-[11px] text-red-600 block mt-1">
                        {validationErrors.shirtSize}
                      </span>
                    )}
                  </div>

                  {/* SIZE ÁO FINISHER (CHỈ XUẤT HIỆN Ở 21KM & 42KM - THEO ẢNH USER) */}
                  {(selectedDistance === '21KM' || selectedDistance === '42KM') && (
                    <div className="pt-3 border-t border-zinc-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-xs font-bold text-zinc-800 uppercase flex items-center gap-1">
                            <span>SIZE ÁO FINISHER VĐV MONG MUỐN *</span>
                            <span className="text-zinc-400 cursor-help" title="Áo vinh danh hoàn thành cự ly trao tại vạch đích">(?)</span>
                          </label>
                          <span className="text-[11px] text-zinc-500 font-mono block">
                            Áo Finisher được sản xuất theo size Unisex
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowFinisherSizeChart(!showFinisherSizeChart)}
                          className="text-xs underline hover:text-black text-zinc-700 cursor-pointer flex items-center gap-1"
                        >
                          <Shirt className="w-3.5 h-3.5" />
                          <span>{showFinisherSizeChart ? 'Đóng bảng size' : 'Bảng kích thước'}</span>
                        </button>
                      </div>

                      {showFinisherSizeChart && (
                        <div className="p-3 mb-2 bg-zinc-50 border border-zinc-300 rounded text-xs space-y-2 animate-in fade-in">
                          <div className="font-bold uppercase text-zinc-900 flex items-center justify-between">
                            <span>BẢNG KÍCH THƯỚC ÁO FINISHER (SIZE UNISEX)</span>
                            <span className="text-[10px] text-zinc-500">Đơn vị: CM</span>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-center border-collapse border border-zinc-300 text-[11px]">
                              <thead>
                                <tr className="bg-zinc-200 text-zinc-900">
                                  <th className="p-1.5 border border-zinc-300 text-left">Thông số</th>
                                  <th className="p-1.5 border border-zinc-300">2XS</th>
                                  <th className="p-1.5 border border-zinc-300">XS</th>
                                  <th className="p-1.5 border border-zinc-300">S</th>
                                  <th className="p-1.5 border border-zinc-300">M</th>
                                  <th className="p-1.5 border border-zinc-300">L</th>
                                  <th className="p-1.5 border border-zinc-300">XL</th>
                                  <th className="p-1.5 border border-zinc-300">2XL</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="p-1.5 border border-zinc-300 font-bold text-left">Dài áo (cm)</td>
                                  <td className="p-1.5 border border-zinc-300">59.5</td>
                                  <td className="p-1.5 border border-zinc-300">62</td>
                                  <td className="p-1.5 border border-zinc-300">64.5</td>
                                  <td className="p-1.5 border border-zinc-300">67</td>
                                  <td className="p-1.5 border border-zinc-300">69.5</td>
                                  <td className="p-1.5 border border-zinc-300">72</td>
                                  <td className="p-1.5 border border-zinc-300">74.5</td>
                                </tr>
                                <tr>
                                  <td className="p-1.5 border border-zinc-300 font-bold text-left">Vòng ngực (cm)</td>
                                  <td className="p-1.5 border border-zinc-300">45</td>
                                  <td className="p-1.5 border border-zinc-300">47.5</td>
                                  <td className="p-1.5 border border-zinc-300">50</td>
                                  <td className="p-1.5 border border-zinc-300">52.5</td>
                                  <td className="p-1.5 border border-zinc-300">55</td>
                                  <td className="p-1.5 border border-zinc-300">57.5</td>
                                  <td className="p-1.5 border border-zinc-300">60</td>
                                </tr>
                                <tr>
                                  <td className="p-1.5 border border-zinc-300 font-bold text-left">Dài tay (cm)</td>
                                  <td className="p-1.5 border border-zinc-300">79</td>
                                  <td className="p-1.5 border border-zinc-300">80</td>
                                  <td className="p-1.5 border border-zinc-300">81</td>
                                  <td className="p-1.5 border border-zinc-300">82</td>
                                  <td className="p-1.5 border border-zinc-300">83</td>
                                  <td className="p-1.5 border border-zinc-300">84</td>
                                  <td className="p-1.5 border border-zinc-300">85</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-xs">
                        {['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL'].map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => {
                              setFinisherShirtSize(sz);
                              if (validationErrors.finisherShirtSize) setValidationErrors((prev) => ({ ...prev, finisherShirtSize: '' }));
                            }}
                            className={`py-2.5 sm:py-3 border rounded font-bold transition-all cursor-pointer text-center ${
                              finisherShirtSize === sz
                                ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm'
                                : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100 hover:border-zinc-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                      {validationErrors.finisherShirtSize && (
                        <span className="text-[11px] text-red-600 block mt-1">
                          {validationErrors.finisherShirtSize}
                        </span>
                      )}
                    </div>
                  )}

                </div>

                {/* Ngày tháng năm sinh (Ảnh 2) */}
                <div className="pt-2 border-t border-zinc-200">
                  <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1.5">
                    <span>NGÀY THÁNG NĂM SINH *</span>
                    <span className="text-zinc-400 cursor-help" title="Căn cứ để tính nhóm tuổi tranh giải chính thức">(?)</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    <select
                      value={dobDay}
                      onChange={(e) => {
                        setDobDay(Number(e.target.value));
                        if (validationErrors.dob) setValidationErrors((prev) => ({ ...prev, dob: '' }));
                      }}
                      className="p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                    >
                      <option value={0}>-- Chọn ngày --</option>
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                        <option key={d} value={d}>Ngày {d}</option>
                      ))}
                    </select>
                    <select
                      value={dobMonth}
                      onChange={(e) => {
                        setDobMonth(Number(e.target.value));
                        if (validationErrors.dob) setValidationErrors((prev) => ({ ...prev, dob: '' }));
                      }}
                      className="p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                    >
                      <option value={0}>-- Chọn tháng --</option>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                        <option key={m} value={m}>Tháng {m}</option>
                      ))}
                    </select>
                    <select
                      value={dobYear}
                      onChange={(e) => {
                        setDobYear(Number(e.target.value));
                        if (validationErrors.dob) setValidationErrors((prev) => ({ ...prev, dob: '' }));
                      }}
                      className="p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                    >
                      <option value={0}>-- Chọn năm --</option>
                      {Array.from({ length: 70 }, (_, i) => 2012 - i).map((y) => (
                        <option key={y} value={y}>Năm {y}</option>
                      ))}
                    </select>
                  </div>
                  {/* Dòng hiển thị nhóm tuổi chuẩn wireframe */}
                  {currentAgeGroup ? (
                    <div className="text-xs font-mono font-bold text-zinc-800 mt-2 flex items-center gap-1">
                      <span>• Bạn đang trong nhóm tuổi {currentAgeGroup} tính đến ngày thi đấu</span>
                    </div>
                  ) : (
                    <div className="text-xs font-mono text-zinc-500 mt-2 flex items-center gap-1">
                      <span>• Vui lòng chọn ngày tháng năm sinh để hệ thống xác định nhóm tuổi thi đấu</span>
                    </div>
                  )}
                  {validationErrors.dob && (
                    <span className="text-[11px] font-mono text-red-600 block mt-1">
                      {validationErrors.dob}
                    </span>
                  )}
                </div>

                {/* Quốc tịch & Tỉnh thành & Nghề nghiệp (Ảnh 2 & 5) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-200">
                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>QUỐC TỊCH</span>
                      <span className="text-zinc-400 cursor-help" title="Quốc tịch VĐV">(?)</span>
                    </label>
                    <select
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                      className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                    >
                      <option value="Việt Nam">VN Việt Nam</option>
                      <option value="United States">US Hoa Kỳ</option>
                      <option value="Japan">JP Nhật Bản</option>
                      <option value="South Korea">KR Hàn Quốc</option>
                      <option value="Singapore">SG Singapore</option>
                      <option value="Australia">AU Úc</option>
                      <option value="United Kingdom">UK Vương Quốc Anh</option>
                      <option value="France">FR Pháp</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>TỈNH THÀNH *</span>
                      <span className="text-zinc-400 cursor-help" title="Tỉnh/Thành phố đang cư trú">(?)</span>
                    </label>
                    <select
                      value={province}
                      onChange={(e) => {
                        setProvince(e.target.value);
                        if (validationErrors.province) setValidationErrors((prev) => ({ ...prev, province: '' }));
                      }}
                      className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                    >
                      <option value="">-- Chọn Tỉnh / Thành phố --</option>
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Hải Phòng">Hải Phòng</option>
                      <option value="Khánh Hòa">Khánh Hòa</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="Bình Định">Bình Định</option>
                      <option value="Thừa Thiên Huế">Thừa Thiên Huế</option>
                      <option value="Quảng Ninh">Quảng Ninh</option>
                      <option value="Cần Thơ">Cần Thơ</option>
                      <option value="Bà Rịa - Vũng Tàu">Bà Rịa - Vũng Tàu</option>
                      <option value="Khác">Tỉnh / Thành khác</option>
                    </select>
                    {validationErrors.province && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.province}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1">
                      <span>NGHỀ NGHIỆP</span>
                      <span className="text-zinc-400 cursor-help" title="Thống kê ngành nghề phục vụ công tác tổ chức giải">(?)</span>
                    </label>
                    <select
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none cursor-pointer"
                    >
                      <option value="">-- Chọn Nghề nghiệp --</option>
                      {OCCUPATIONS_LIST.map((occ) => (
                        <option key={occ} value={occ}>{occ}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Nhóm máu (Ảnh 2) */}
                <div className="pt-2 border-t border-zinc-200">
                  <label className="text-xs font-mono font-bold text-zinc-800 uppercase flex items-center gap-1 mb-1.5">
                    <span>NHÓM MÁU</span>
                    <span className="text-zinc-400 cursor-help" title="Thông tin y tế hỗ trợ cấp cứu đường chạy">(?)</span>
                  </label>
                  <div className="flex flex-wrap gap-2 font-mono text-xs">
                    {[
                      { id: 'UNKNOWN', label: 'Không rõ' },
                      { id: 'O', label: 'O' },
                      { id: 'A', label: 'A' },
                      { id: 'B', label: 'B' },
                      { id: 'AB', label: 'AB' },
                    ].map((bt) => (
                      <button
                        key={bt.id}
                        type="button"
                        onClick={() => setBloodType(bt.id)}
                        className={`px-4 py-2 border rounded font-bold transition-all cursor-pointer ${
                          bloodType === bt.id
                            ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs'
                            : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                        }`}
                      >
                        {bt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Câu hỏi bệnh lý mãn tính 4/ (Ảnh 2 & 7) */}
                <div className="p-3.5 bg-zinc-50 border border-zinc-200 rounded text-xs font-mono">
                  <div className="font-bold text-zinc-800 mb-2">
                    4/ Bạn có mắc các bệnh lý mãn tính về (Tim mạch, Huyết áp, Hô hấp) không ?
                  </div>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="chronic_condition"
                        checked={hasChronicCondition === 'no'}
                        onChange={() => setHasChronicCondition('no')}
                        className="w-4 h-4 accent-zinc-900 cursor-pointer"
                      />
                      <span className="text-zinc-800 font-bold">Không</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="chronic_condition"
                        checked={hasChronicCondition === 'yes'}
                        onChange={() => setHasChronicCondition('yes')}
                        className="w-4 h-4 accent-zinc-900 cursor-pointer"
                      />
                      <span className="text-zinc-800 font-bold">Có</span>
                    </label>
                  </div>
                  {hasChronicCondition === 'yes' && (
                    <div className="mt-2.5 pt-2 border-t border-zinc-200">
                      <label className="block text-[11px] text-zinc-700 font-bold mb-1">
                        Vui lòng ghi rõ tình trạng bệnh để BTC bố trí trạm y tế theo dõi:
                      </label>
                      <input
                        type="text"
                        value={medicalNotes}
                        onChange={(e) => setMedicalNotes(e.target.value)}
                        placeholder="Ví dụ: Từng mổ tim năm 2021, tiền sử tăng huyết áp nhẹ..."
                        className="w-full p-2 bg-white border border-red-300 rounded text-xs outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Thành tích dự kiến (HH:MM) - Ảnh 2 & 7 */}
                <div className="p-3.5 bg-zinc-50 border border-zinc-200 rounded text-xs font-mono space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-zinc-800 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span>THÀNH TÍCH DỰ KIẾN (HH:MM) *</span>
                      <span className="text-zinc-400 cursor-help" title="Dùng để xếp Wave xuất phát phù hợp với tốc độ của bạn">(?)</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 italic">
                      Mục tiêu cự ly {selectedDistance}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500">
                    Nhập thời gian hoàn thành mục tiêu (Định dạng Giờ : Phút, không có giây)
                  </p>

                  <div className="grid grid-cols-2 gap-3 max-w-sm">
                    <div>
                      <div className="text-[10px] text-zinc-400 mb-0.5">GIỜ (HH) 00 - 23</div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          maxLength={2}
                          value={targetHours}
                          placeholder="04"
                          onChange={(e) => setTargetHours(e.target.value.replace(/\D/g, ''))}
                          className="w-20 p-2 text-center bg-white border border-zinc-300 rounded font-mono font-bold text-sm focus:border-zinc-900 outline-none"
                        />
                        <span className="text-zinc-500 font-bold">Giờ</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-zinc-400 mb-0.5">PHÚT (MM) 00 - 59</div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          maxLength={2}
                          value={targetMinutes}
                          placeholder="30"
                          onChange={(e) => setTargetMinutes(e.target.value.replace(/\D/g, ''))}
                          className="w-20 p-2 text-center bg-white border border-zinc-300 rounded font-mono font-bold text-sm focus:border-zinc-900 outline-none"
                        />
                        <span className="text-zinc-500 font-bold">Phút</span>
                      </div>
                    </div>
                  </div>

                  {/* Gợi ý nhanh */}
                  <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="text-zinc-500 font-bold uppercase">GỢI Ý NHANH:</span>
                    {[
                      { h: '00', m: '25' },
                      { h: '00', m: '35' },
                      { h: '00', m: '45' },
                      { h: '01', m: '45' },
                      { h: '03', m: '45' },
                      { h: '04', m: '30' },
                    ].map((s) => (
                      <button
                        key={`${s.h}:${s.m}`}
                        type="button"
                        onClick={() => {
                          setTargetHours(s.h);
                          setTargetMinutes(s.m);
                        }}
                        className="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded font-mono text-[11px] cursor-pointer"
                      >
                        {s.h}:{s.m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Khảo sát Vận hành cho BTC (Ảnh 7) */}
                <div className="p-3.5 bg-zinc-50 border border-zinc-200 rounded text-xs font-mono space-y-3">
                  <div className="font-bold text-zinc-900 flex items-center gap-1.5 border-b border-zinc-200 pb-1.5">
                    <HelpCircle className="w-4 h-4 text-zinc-700" />
                    <span>THÔNG TIN CẦN THIẾT CHO BAN TỔ CHỨC</span>
                  </div>

                  <div>
                    <div className="font-bold text-zinc-800 mb-1.5">
                      1/ Bạn có dự định gửi đồ không ?
                    </div>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="survey_luggage"
                          checked={luggageDrop === 'no'}
                          onChange={() => setLuggageDrop('no')}
                          className="w-4 h-4 accent-zinc-900 cursor-pointer"
                        />
                        <span className="text-zinc-800">Không gửi đồ</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="survey_luggage"
                          checked={luggageDrop === 'yes'}
                          onChange={() => setLuggageDrop('yes')}
                          className="w-4 h-4 accent-zinc-900 cursor-pointer"
                        />
                        <span className="text-zinc-800">Có gửi đồ (BTC trông giữ miễn phí)</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <div className="font-bold text-zinc-800 mb-1.5">
                      3/ Bạn dự kiến lấy racekit vào thời gian nào ?
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { id: 'fri_pm', label: 'Chiều thứ 6 (13:00 - 18:00)' },
                        { id: 'sat_am', label: 'Sáng thứ 7 (08:00 - 12:00)' },
                        { id: 'sat_pm', label: 'Chiều thứ 7 (13:00 - 19:00)' },
                      ].map((rk) => (
                        <button
                          key={rk.id}
                          type="button"
                          onClick={() => setRacekitPickupTime(rk.id as any)}
                          className={`p-2 border rounded text-left transition-all cursor-pointer ${
                            racekitPickupTime === rk.id
                              ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                              : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                          }`}
                        >
                          <span className="block text-[11px]">{rk.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CARD THÔNG TIN LIÊN HỆ KHẨN CẤP (Ảnh 3 - Bắt buộc cho VĐV người lớn) */}
            {!isKun && (
              <div className="bg-white border border-zinc-300 rounded-lg p-5 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-zinc-100 text-zinc-700 flex items-center justify-center font-bold text-xs border border-zinc-300">
                      📞
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-950 text-sm uppercase">
                        Thông tin liên hệ khẩn cấp
                      </h4>
                      <p className="text-[11px] text-zinc-500">
                        Thông tin người thân để Ban tổ chức liên hệ trong các trường hợp cần thiết
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-800 border border-zinc-300 rounded text-[10px] font-bold uppercase">
                    BẮT BUỘC
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-zinc-800 uppercase mb-1">
                      TÊN NGƯỜI LIÊN LẠC *
                    </label>
                    <input
                      type="text"
                      required
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value.toUpperCase())}
                      placeholder="Họ và tên người có thể liên hệ khẩn cấp"
                      className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none"
                    />
                    {validationErrors.emergencyName && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1">
                        {validationErrors.emergencyName}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-800 uppercase mb-1">
                      ĐIỆN THOẠI *
                    </label>
                    <input
                      type="tel"
                      required
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      placeholder="Số điện thoại người liên hệ khẩn cấp"
                      className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none"
                    />
                    <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                      * Số điện thoại khẩn cấp không được trùng với số điện thoại đăng ký
                    </span>
                    {validationErrors.emergencyPhone && (
                      <span className="text-[11px] font-mono text-red-600 block mt-1 font-bold">
                        {validationErrors.emergencyPhone}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Kun Kids Safety & Care Notes */}
            {isKun && (
              <div className="bg-white border border-zinc-300 rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                      C. LƯU Ý AN TOÀN ĐƯỜNG CHẠY KUN MARATHON (1KM)
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded uppercase font-bold">
                    QUY ĐỊNH AN TOÀN CHO BÉ
                  </span>
                </div>

                <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded font-mono text-xs text-amber-950 space-y-2">
                  <p className="font-bold flex items-center gap-1.5">
                    <span>★ ĐƯỜNG CHẠY KHÉP KÍN DÀNH RIÊNG CHO CÁC BÉ (6 - 10 TUỔI):</span>
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-[11px] text-zinc-700">
                    <li>Đường chạy 1KM được rào chắn an toàn 100% tại Quảng trường, hoàn toàn không tiếp giáp với luồng xe cơ giới.</li>
                    <li>Phụ huynh được bố trí làn đồng hành và khu vực đón bé trực tiếp tại Vạch Đích an toàn.</li>
                    <li>Bé được trang bị vòng đeo tay định danh ghi rõ SĐT Phụ huynh và trạm y tế lưu động túc trực suốt chặng.</li>
                  </ul>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-zinc-800 uppercase mb-1">
                    Ghi chú tiền sử sức khỏe / Dị ứng của bé (Nếu có)
                  </label>
                  <input
                    type="text"
                    value={medicalNotes}
                    onChange={(e) => setMedicalNotes(e.target.value)}
                    placeholder="Ví dụ: Bé dị ứng sữa bò, hen suyễn nhẹ, hoặc hoàn toàn khỏe mạnh..."
                    className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded font-mono text-xs focus:bg-white focus:border-zinc-900 outline-none"
                  />
                </div>
              </div>
            )}

            {/* Bottom Step Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white border border-zinc-300 rounded-lg">
              <button
                type="button"
                onClick={handlePrevStep}
                className="w-full sm:w-auto px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer"
              >
                ← Quay lại bước 1
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handleQuickAutofill}
                  className="px-2.5 py-2 border border-zinc-300 hover:border-zinc-500 bg-white text-zinc-500 hover:text-black font-mono text-xs rounded transition-colors cursor-pointer flex items-center gap-1"
                  title="Điền dữ liệu mẫu"
                >
                  <Zap className="w-3 h-3 text-zinc-500" />
                  <span>Test fill</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <span>Tiếp tục: Dịch vụ & Phụ kiện</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================= STEP 3: DỊCH VỤ & PHỤ KIỆN GIA TĂNG ================= */}
        {currentStep === 3 && (
          <div className="space-y-6">
            
            <div className="bg-white border border-zinc-300 rounded-lg p-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">
                <div>
                  <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">
                    {isKun ? 'GÓI QUYỀN LỢI & VẬT PHẨM TÀI TRỢ KUN MARATHON (0 VNĐ)' : 'DỊCH VỤ GIA TĂNG, CHỌN SỐ BIB & ĐỒ LƯU NIỆM (OPTIONAL)'}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {isKun
                      ? 'Toàn bộ race-kit và quà tặng dinh dưỡng cho bé được nhãn hàng Lof Kun tài trợ 100% miễn phí'
                      : 'Các tiện ích không bắt buộc: Chọn số BIB phong thủy, Đặt phòng khách sạn gần vạch xuất phát, Mua mũ nón cốc kỷ niệm'}
                  </p>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                  isKun ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-zinc-100 text-zinc-700 border border-zinc-300'
                }`}>
                  {isKun ? 'TÀI TRỢ 100% MIỄN PHÍ' : 'TÙY CHỌN / OPTIONAL'}
                </span>
              </div>

              {isKun ? (
                /* Kun Kids Free Included Benefits Grid */
                <div className="space-y-4">
                  <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-lg text-xs font-mono text-amber-950 flex items-start gap-3">
                    <Heart className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm block text-amber-900">GÓI RACE-KIT TRỌN GÓI MIỄN PHÍ DÀNH CHO BÉ:</strong>
                      <span className="text-[11px] text-zinc-700 leading-relaxed block mt-1">
                        Khi đăng ký thành công cự ly 1KM Kun Marathon, bé sẽ được nhận trọn bộ trang thiết bị thi đấu chính hãng Lof Kun tại sự kiện Expo mà không tốn bất kỳ chi phí nào:
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
                    {[
                      { title: 'Áo chạy bộ Lof Kun Kids', desc: `Size ${kunKidShirtSize} thoáng khí cao cấp`, status: 'ĐÃ BAO GỒM', badge: '0 VNĐ' },
                      { title: 'Nón thể thao Lof Kun năng động', desc: 'Chống nắng chuyên dụng cho các bé', status: 'ĐÃ BAO GỒM', badge: '0 VNĐ' },
                      { title: 'Huy chương Kun Finisher 1KM', desc: 'Đúc nổi kim loại mạ vàng lưu niệm', status: 'VẠCH ĐÍCH', badge: '0 VNĐ' },
                      { title: 'Túi rút Finisher & Quà dinh dưỡng', desc: 'Sữa lúa mạch Lof Kun & bánh dinh dưỡng', status: 'ĐÃ BAO GỒM', badge: '0 VNĐ' },
                      { title: 'Bảo hiểm tai nạn đường chạy', desc: 'Bảo hiểm bảo vệ toàn diện cho bé', status: 'ĐÃ KÍCH HOẠT', badge: '0 VNĐ' },
                      { title: 'Ảnh chụp khoảnh khắc về đích', desc: 'Tải miễn phí qua nhận diện khuôn mặt', status: 'MIỄN PHÍ', badge: '0 VNĐ' },
                    ].map((item, idx) => (
                      <div key={idx} className="p-3.5 bg-zinc-50 border border-zinc-200 rounded flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-1.5 py-0.5 rounded">
                              ✓ {item.status}
                            </span>
                            <span className="text-xs font-black text-amber-700">{item.badge}</span>
                          </div>
                          <div className="font-bold text-zinc-900 mt-2 text-xs">{item.title}</div>
                          <div className="text-[11px] text-zinc-500 mt-0.5">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Adult Upsell & Addons Suite */
                <div className="space-y-8 font-mono">
                  
                  {/* PHẦN 1: CHỌN SỐ BIB (Ảnh 6) */}
                  <div className="border border-zinc-300 rounded-lg p-5 bg-white">
                    <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-zinc-800" />
                        <h4 className="font-bold text-sm text-zinc-900 uppercase">
                          1. CHỌN SỐ BIB THI ĐẤU (TÙY CHỌN SỐ PHONG THỦY)
                        </h4>
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase">
                        SỐ ĐẸP • SỐ Ý NGHĨA
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        {/* 1.1 BIB Ngẫu nhiên */}
                        <div
                          onClick={() => {
                            setBibSelectionMode('random');
                            setSelectedVipBib('');
                            setVipBibPrice(0);
                          }}
                          className={`p-3.5 border rounded-lg cursor-pointer transition-all flex items-center justify-between ${
                            bibSelectionMode === 'random'
                              ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs'
                              : 'border-zinc-200 hover:border-zinc-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="bib_select_mode"
                              checked={bibSelectionMode === 'random'}
                              onChange={() => {
                                setBibSelectionMode('random');
                                setSelectedVipBib('');
                                setVipBibPrice(0);
                              }}
                              className="w-4 h-4 accent-zinc-900 cursor-pointer"
                            />
                            <div>
                              <div className="font-bold text-xs text-zinc-900">BIB ngẫu nhiên</div>
                              <div className="text-[11px] text-zinc-500">Ban tổ chức phát số tự động theo cự ly thi đấu</div>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            Miễn phí
                          </span>
                        </div>

                        {/* 1.2 Nhập số yêu thích */}
                        <div
                          onClick={() => setBibSelectionMode('favorite')}
                          className={`p-3.5 border rounded-lg cursor-pointer transition-all space-y-2.5 ${
                            bibSelectionMode === 'favorite'
                              ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs'
                              : 'border-zinc-200 hover:border-zinc-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="bib_select_mode"
                                checked={bibSelectionMode === 'favorite'}
                                onChange={() => setBibSelectionMode('favorite')}
                                className="w-4 h-4 accent-zinc-900 cursor-pointer"
                              />
                              <div>
                                <div className="font-bold text-xs text-zinc-900">Nhập số yêu thích (Ngày sinh, số xe, số may mắn)</div>
                                <div className="text-[11px] text-zinc-500">Giữ số cá nhân theo tiền tố cự ly</div>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-zinc-900">
                              +150.000 đ
                            </span>
                          </div>

                          {bibSelectionMode === 'favorite' && (
                            <div className="pl-7 pt-2 flex items-center gap-2">
                              <div className="px-3 py-2 bg-zinc-200 border border-zinc-300 rounded font-bold text-xs" title={`Đầu số quy định cho cự ly ${selectedDistance}`}>
                                {getDistanceBibPrefix(selectedDistance)}
                              </div>
                              <input
                                type="text"
                                maxLength={4}
                                value={favoriteBibInput}
                                onChange={(e) => setFavoriteBibInput(e.target.value.replace(/\D/g, ''))}
                                placeholder="Nhập 4 số mong muốn (vd: 8899)"
                                className="p-2 bg-white border border-zinc-300 rounded text-xs font-mono outline-none w-48 font-bold"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (favoriteBibInput.length === 4) {
                                    alert(`Số BIB [${getDistanceBibPrefix(selectedDistance)}${favoriteBibInput}] đang khả dụng và đã được giữ cho bạn!`);
                                  } else {
                                    alert('Vui lòng nhập đủ 4 chữ số!');
                                  }
                                }}
                                className="px-3 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded cursor-pointer"
                              >
                                Chọn
                              </button>
                            </div>
                          )}
                        </div>

                        {/* 1.3 BIB Đẹp / VIP (Ảnh 6) */}
                        <div
                          onClick={() => setBibSelectionMode('vip')}
                          className={`p-3.5 border rounded-lg cursor-pointer transition-all space-y-3 ${
                            bibSelectionMode === 'vip'
                              ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs'
                              : 'border-zinc-200 hover:border-zinc-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="bib_select_mode"
                                checked={bibSelectionMode === 'vip'}
                                onChange={() => setBibSelectionMode('vip')}
                                className="w-4 h-4 accent-zinc-900 cursor-pointer"
                              />
                              <div>
                                <div className="font-bold text-xs text-zinc-900">BIB đẹp / Dãy số phong thủy độc quyền</div>
                                <div className="text-[11px] text-zinc-500">Tứ quý, số lặp, lộc phát, tiến lên</div>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                              Từ 200.000 đ
                            </span>
                          </div>

                          {bibSelectionMode === 'vip' && (
                            <div className="pl-7 space-y-3 pt-1">
                              {Object.entries(VIP_BIBS_BY_PRICE).map(([priceStr, bibs]) => {
                                const pVal = Number(priceStr);
                                return (
                                  <div key={priceStr} className="space-y-1.5">
                                    <div className="text-[11px] font-bold text-zinc-700 flex items-center justify-between">
                                      <span>Mức phí: +{pVal.toLocaleString('vi-VN')} đ</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                      {bibs.map((bNum) => {
                                        const isSelected = selectedVipBib === bNum;
                                        return (
                                          <button
                                            key={bNum}
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setSelectedVipBib(bNum);
                                              setVipBibPrice(pVal);
                                            }}
                                            className={`px-2.5 py-1.5 border rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                                              isSelected
                                                ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs'
                                                : 'bg-white text-zinc-800 border-zinc-300 hover:bg-zinc-100 hover:border-zinc-500'
                                            }`}
                                          >
                                            {bNum} {isSelected && '✓'}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Cột checklist quyền lợi (Ảnh 6) */}
                      <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg space-y-2.5 text-xs">
                        <div className="font-bold text-zinc-900 uppercase border-b border-zinc-200 pb-1.5">
                          QUYỀN LỢI ĐÍNH KÈM SỐ BIB:
                        </div>
                        {[
                          'Toàn bộ cung đường được rào chắn & phân luồng giao thông an toàn',
                          'Bảo hiểm tai nạn thể thao trọn gói cho vận động viên',
                          'Giám sát đường đua & hệ thống chiptiming điện tử',
                          'Nước uống điện giải & trái cây dinh dưỡng toàn cự ly',
                          'Túi racekit chính hãng & quà tặng thương hiệu',
                          'Download toàn bộ ảnh chạy bộ nhận diện AI miễn phí',
                          'Đội ngũ tình nguyện viên & trạm y tế cấp cứu túc trực',
                        ].map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-[11px] text-zinc-700">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* PHẦN 2: KHÁCH SẠN ĐỐI TÁC & XE ĐƯA ĐÓN (Yêu cầu người dùng) */}
                  <div className="border border-zinc-300 rounded-lg p-5 bg-white space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-zinc-800" />
                        <h4 className="font-bold text-sm text-zinc-900 uppercase">
                          2. KHÁCH SẠN ĐỐI TÁC & XE SHUTTLE BUS ĐƯA ĐÓN (OPTIONAL)
                        </h4>
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase">
                        GẦN VẠCH XUẤT PHÁT • CHECK-OUT MUỘN 15:00
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500">
                      Ban Tổ Chức liên kết với các khách sạn tiêu chuẩn nằm sát vạch xuất phát, có chế độ phục vụ bữa sáng sớm lúc 02:30 sáng và hỗ trợ Late Check-out để runner nghỉ ngơi sau khi về đích.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {OFFICIAL_HOTELS.map((hotel) => (
                        <div
                          key={hotel.id}
                          className={`p-4 border rounded-lg transition-all space-y-3 ${
                            selectedHotel === hotel.id
                              ? 'border-2 border-zinc-900 bg-zinc-50/70 shadow-sm'
                              : 'border-zinc-200 bg-white hover:border-zinc-300'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-bold text-xs text-zinc-950">{hotel.name}</div>
                              <div className="text-[11px] text-blue-700 font-bold mt-0.5">
                                📍 {hotel.distanceToStart}
                              </div>
                            </div>
                            <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              ⭐ {hotel.rating}
                            </span>
                          </div>

                          <div className="space-y-1 text-[11px] text-zinc-600 bg-white p-2.5 rounded border border-zinc-100">
                            {hotel.benefits.map((b, i) => (
                              <div key={i} className="flex items-center gap-1.5">
                                <span className="text-emerald-600 font-bold">✓</span>
                                <span>{b}</span>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-2 pt-1 border-t border-zinc-200">
                            {hotel.rooms.map((room) => {
                              const isRoomSelected = selectedHotel === hotel.id && hotelRoomType === room.type;
                              return (
                                <button
                                  key={room.type}
                                  type="button"
                                  onClick={() => {
                                    if (isRoomSelected) {
                                      setSelectedHotel('none');
                                      setHotelPrice(0);
                                    } else {
                                      setSelectedHotel(hotel.id);
                                      setHotelRoomType(room.type);
                                      setHotelPrice(room.price);
                                    }
                                  }}
                                  className={`w-full p-2.5 rounded border text-left flex items-center justify-between text-xs transition-colors cursor-pointer ${
                                    isRoomSelected
                                      ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                                      : 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                                  }`}
                                >
                                  <div>
                                    <div>{room.label}</div>
                                    <div className={`text-[10px] ${isRoomSelected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                                      1 đêm (Đã gồm ăn sáng VĐV)
                                    </div>
                                  </div>
                                  <div className="font-mono font-bold shrink-0">
                                    {isRoomSelected ? 'ĐÃ CHỌN ✓' : `+${room.price.toLocaleString('vi-VN')} đ`}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Vé xe Shuttle Bus đưa đón */}
                    <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="font-bold text-zinc-900 flex items-center gap-1.5">
                          <span>🚌 Vé xe Shuttle Bus đưa đón khứ hồi Ban Tổ Chức</span>
                          <span className="text-[10px] bg-zinc-200 px-1.5 py-0.5 rounded">HÀ NỘI ⇄ HẢI PHÒNG</span>
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          Xe 45 chỗ đời mới, đón tại Cổng Rạp xiếc Trung ương (Hà Nội) thẳng tới Expo & Vạch xuất phát lúc 02:00 sáng.
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-bold text-zinc-950">250.000 đ / vé</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setShuttleBusQty(Math.max(0, shuttleBusQty - 1))}
                            className="w-7 h-7 bg-white border border-zinc-300 rounded font-bold hover:bg-zinc-100 cursor-pointer flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-bold text-xs">{shuttleBusQty}</span>
                          <button
                            type="button"
                            onClick={() => setShuttleBusQty(shuttleBusQty + 1)}
                            className="w-7 h-7 bg-white border border-zinc-300 rounded font-bold hover:bg-zinc-100 cursor-pointer flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* PHẦN 3: VẬT PHẨM LƯU NIỆM CHÍNH THỨC (Mũ, Cốc, Áo gió... theo yêu cầu) */}
                  <div className="border border-zinc-300 rounded-lg p-5 bg-white space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-zinc-800" />
                        <h4 className="font-bold text-sm text-zinc-900 uppercase">
                          3. VẬT PHẨM LƯU NIỆM ĐỘC QUYỀN (OFFICIAL MERCHANDISE - OPTIONAL)
                        </h4>
                      </div>
                      <span className="text-[10px] text-zinc-500 uppercase">
                        MŨ NÓN • CỐC GIỮ NHIỆT • ÁO KHOÁC FINISHER
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {MERCHANDISE_ITEMS.map((item) => {
                        const qty = merchQuantities[item.id] || 0;
                        const isAdded = qty > 0;
                        return (
                          <div
                            key={item.id}
                            className={`p-4 border rounded-lg flex flex-col justify-between transition-all ${
                              isAdded
                                ? 'border-2 border-zinc-900 bg-white shadow-xs ring-1 ring-zinc-900/10'
                                : 'border-zinc-200 bg-zinc-50/50 hover:bg-white hover:border-zinc-300'
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between">
                                <span className="text-2xl">{item.icon}</span>
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-800 uppercase">
                                  {item.tag}
                                </span>
                              </div>
                              <div className="font-bold text-xs text-zinc-950 mt-2">{item.name}</div>
                              <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">{item.desc}</p>
                            </div>

                            <div className="pt-3 mt-3 border-t border-zinc-200 flex items-center justify-between">
                              <span className="font-bold text-xs text-zinc-900">
                                {item.price.toLocaleString('vi-VN')} đ
                              </span>

                              {isAdded ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setMerchQuantities((prev) => ({ ...prev, [item.id]: Math.max(0, qty - 1) }))}
                                    className="w-6 h-6 bg-zinc-100 border border-zinc-300 rounded font-bold text-xs hover:bg-zinc-200 cursor-pointer flex items-center justify-center"
                                  >
                                    -
                                  </button>
                                  <span className="w-5 text-center font-bold text-xs">{qty}</span>
                                  <button
                                    type="button"
                                    onClick={() => setMerchQuantities((prev) => ({ ...prev, [item.id]: qty + 1 }))}
                                    className="w-6 h-6 bg-zinc-100 border border-zinc-300 rounded font-bold text-xs hover:bg-zinc-200 cursor-pointer flex items-center justify-center"
                                  >
                                    +
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setMerchQuantities((prev) => ({ ...prev, [item.id]: 1 }))}
                                  className="px-3 py-1 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded cursor-pointer transition-colors"
                                >
                                  + Thêm
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Bottom Step Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white border border-zinc-300 rounded-lg">
              <button
                type="button"
                onClick={handlePrevStep}
                className="w-full sm:w-auto px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer text-center"
              >
                ← Quay lại bước 2
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-4 py-2.5 border border-zinc-400 hover:bg-zinc-100 text-zinc-800 font-mono text-xs uppercase rounded transition-colors cursor-pointer"
                  title="Không chọn phụ kiện hoặc khách sạn, đi thẳng đến thanh toán"
                >
                  Bỏ qua tiện ích
                </button>

                <div className="text-right font-mono hidden md:block">
                  <span className="text-[10px] text-zinc-500 uppercase block">Tiện ích đã chọn:</span>
                  <span className="text-sm font-bold text-zinc-950">
                    +{totalOptionalServices.toLocaleString('vi-VN')} đ
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>{isKun ? 'Tiếp tục: Xác nhận vé 0đ' : 'Tiếp tục: Thanh toán'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================= STEP 4: ĐIỀU LỆ & GIỮ CHỖ BIB (WAIVER & CHECKOUT) ================= */}
        {currentStep === 4 && (
          <div className="space-y-6">
            
            {/* 4.1 Waiver & Privacy Agreements (Ảnh 3) */}
            <div className="bg-white border border-zinc-300 rounded-lg p-5 space-y-3 font-mono">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-zinc-700" />
                  <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-900">
                    {isKun
                      ? 'A. BẢN CAM KẾT GIÁM HỘ & ĐỒNG THUẬN CHO BÉ THAM GIA KUN MARATHON (1KM)'
                      : 'A. BẢN CAM KẾT SỨC KHỎE, MIỄN TRỪ TRÁCH NHIỆM & BẢO MẬT DỮ LIỆU'}
                  </h3>
                </div>
                <span className="text-[10px] text-zinc-400 uppercase">
                  BẮT BUỘC ĐỒNG Ý
                </span>
              </div>

              {/* Checkbox đồng ý (Ảnh 3) */}
              <label className="flex items-start gap-3 p-3.5 bg-zinc-50 border border-zinc-300 rounded hover:bg-zinc-100 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={waiverTermsAgreed}
                  onChange={(e) => setWaiverTermsAgreed(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-zinc-900 rounded cursor-pointer"
                />
                <span className="text-zinc-900 font-bold text-xs leading-relaxed">
                  Tôi đồng ý với Miễn trừ trách nhiệm và Chính sách bảo mật dữ liệu cá nhân dưới đây.
                </span>
              </label>
              {validationErrors.waiverTerms && (
                <span className="text-[11px] text-red-600 block pl-2 font-bold">
                  {validationErrors.waiverTerms}
                </span>
              )}

              {/* Khung cuộn văn bản điều khoản (Ảnh 3) */}
              <div className="p-4 bg-zinc-50 border border-zinc-300 rounded h-36 overflow-y-auto text-xs text-zinc-600 leading-relaxed font-sans space-y-2">
                <p className="font-bold text-zinc-800">
                  Tôi, Vận động viên hay Bố mẹ/ người bảo hộ của trẻ, đã hiểu và đồng ý:
                </p>
                <p>
                  <strong>I/ Bảo mật dữ liệu cá nhân</strong><br />
                  Bằng việc đăng ký mua BIB tham dự giải chạy VnExpress Marathon, bạn đảm bảo rằng bạn tự mình/đã được ủy quyền thực hiện đăng ký và cung cấp thông tin người chạy, đồng thời cho phép chúng tôi thu thập, xử lý và lưu trữ dữ liệu cá nhân của bạn/người ủy quyền bạn đăng ký phục vụ công tác tổ chức, bảo hiểm, y tế và truyền thông sự kiện.
                </p>
                <p>
                  <strong>II/ Miễn trừ trách nhiệm & An toàn y tế</strong><br />
                  Tôi tự nguyện tham gia giải chạy và hiểu rõ các rủi ro thể lực trên đường chạy cự ly dài. Tôi cam kết đã kiểm tra sức khỏe tổng quát, có sự chuẩn bị thể lực đầy đủ và tuân thủ mọi hướng dẫn của Ban Tổ Chức, trọng tài và đội ngũ y tế cứu thương.
                </p>
                <p>
                  <strong>III/ Quy định Cut-Off Time & Doping</strong><br />
                  Vận động viên chấp thuận tuân thủ thời gian cut-off (COT) từng trạm tiếp sức và vạch đích, chấp nhận kiểm tra chất kích thích (doping) nếu có yêu cầu từ Liên đoàn Điền kinh.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                <label className="flex items-start gap-2 p-2 bg-zinc-50 border border-zinc-200 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={waiverHealthAgreed}
                    onChange={(e) => setWaiverHealthAgreed(e.target.checked)}
                    className="mt-0.5 accent-zinc-900 cursor-pointer"
                  />
                  <span>Xác nhận đủ thể lực & không mắc bệnh tim mạch/hô hấp nguy hiểm.</span>
                </label>
                <label className="flex items-start gap-2 p-2 bg-zinc-50 border border-zinc-200 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={waiverAccurateAgreed}
                    onChange={(e) => setWaiverAccurateAgreed(e.target.checked)}
                    className="mt-0.5 accent-zinc-900 cursor-pointer"
                  />
                  <span>Xác nhận thông tin CCCD & SĐT khai báo là hoàn toàn chính xác.</span>
                </label>
              </div>
            </div>

            {/* 4.2 Xuất hóa đơn Doanh nghiệp, Tổ chức (Ảnh 4) */}
            {!isKun && (
              <div className="bg-white border border-zinc-300 rounded-lg p-5 space-y-4 font-mono">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isVatInvoice}
                    onChange={(e) => setIsVatInvoice(e.target.checked)}
                    className="w-4 h-4 accent-zinc-900 cursor-pointer"
                  />
                  <span className="font-bold text-xs text-zinc-900 uppercase">
                    Xuất hóa đơn doanh nghiệp, tổ chức (Hóa đơn GTGT điện tử)
                  </span>
                </label>

                {isVatInvoice && (
                  <div className="space-y-3.5 pt-2 border-t border-zinc-200 animate-in fade-in">
                    {/* Dòng lưu ý đỏ/cam (Ảnh 4) */}
                    <div className="p-3 bg-amber-50 border border-amber-300 rounded text-xs text-amber-900 leading-relaxed font-sans">
                      <strong>Lưu ý:</strong> Hệ thống đã xuất hóa đơn tự động. Sau khi xuất, mọi thông tin sẽ không thể thay đổi dưới bất kỳ hình thức nào.
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-zinc-800 font-bold mb-1">
                          Mã số thuế *
                        </label>
                        <input
                          type="text"
                          value={vatTaxCode}
                          onChange={(e) => setVatTaxCode(e.target.value.trim())}
                          placeholder="Ví dụ: 0101248141"
                          className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none"
                        />
                        {validationErrors.vatTaxCode && (
                          <span className="text-[11px] text-red-600 block mt-1">
                            {validationErrors.vatTaxCode}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-zinc-800 font-bold mb-1">
                          Tên công ty *
                        </label>
                        <input
                          type="text"
                          value={vatCompanyName}
                          onChange={(e) => setVatCompanyName(e.target.value)}
                          placeholder="Ví dụ: Công ty Cổ phần Dịch vụ Trực tuyến FPT"
                          className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none uppercase"
                        />
                        {validationErrors.vatCompanyName && (
                          <span className="text-[11px] text-red-600 block mt-1">
                            {validationErrors.vatCompanyName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-zinc-800 font-bold mb-1 text-xs">
                        Địa chỉ *
                      </label>
                      <textarea
                        rows={2}
                        value={vatAddress}
                        onChange={(e) => setVatAddress(e.target.value)}
                        placeholder="Nhập địa chỉ bao gồm Phường/Xã, Quận/Huyện, Tỉnh/Thành phố (nếu có)"
                        className="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded text-xs focus:bg-white focus:border-zinc-900 outline-none"
                      />
                      {validationErrors.vatAddress && (
                        <span className="text-[11px] text-red-600 block mt-1">
                          {validationErrors.vatAddress}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4.3 Nhập mã ưu đãi (Ảnh 8) */}
            {!isKun && (
              <div className="bg-white border border-zinc-300 rounded-lg p-5 font-mono">
                <div className="max-w-md space-y-2">
                  <label className="text-xs font-bold text-zinc-800 flex items-center gap-1.5 uppercase">
                    <span>🎟 Nhập mã ưu đãi:</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={couponCodeInput}
                      onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                      placeholder="Mã voucher giảm giá..."
                      className="p-2.5 bg-zinc-50 border border-zinc-300 rounded text-xs flex-1 uppercase focus:bg-white focus:border-zinc-900 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!couponCodeInput.trim()) {
                          setCouponMsg({ text: 'Vui lòng nhập mã ưu đãi', type: 'error' });
                          return;
                        }
                        const c = couponCodeInput.trim().toUpperCase();
                        if (c === 'VMVIP2026' || c === 'RUNNER2026') {
                          setAppliedCoupon({ code: c, discount: 100000, title: 'Voucher Runner Thân Thiết (-100.000đ)' });
                          setCouponMsg({ text: 'Áp dụng thành công! Giảm 100.000 VNĐ', type: 'success' });
                        } else if (c === 'EARLY10') {
                          const d = Math.round(basePrice * 0.1);
                          setAppliedCoupon({ code: c, discount: d, title: 'Voucher Early Bird (-10%)' });
                          setCouponMsg({ text: `Áp dụng thành công! Giảm ${d.toLocaleString('vi-VN')} VNĐ`, type: 'success' });
                        } else {
                          setCouponMsg({ text: 'Mã ưu đãi không hợp lệ hoặc đã hết lượt áp dụng', type: 'error' });
                        }
                      }}
                      className="px-4 py-2.5 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded cursor-pointer transition-colors"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {couponMsg && (
                    <div className={`text-xs ${couponMsg.type === 'success' ? 'text-emerald-700 font-bold' : 'text-red-600'}`}>
                      {couponMsg.text}
                    </div>
                  )}
                  <div className="text-[11px] text-zinc-400">
                    Gợi ý thử nghiệm: <code>VMVIP2026</code> (giảm 100k) hoặc <code>EARLY10</code> (giảm 10%)
                  </div>
                </div>
              </div>
            )}

            {/* 4.4 Bảng số tiền cần thanh toán (Ảnh 8) */}
            <div className="bg-white border border-zinc-300 rounded-lg p-5 font-mono">
              <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-2 mb-3">
                Số tiền bạn cần thanh toán:
              </h3>

              <div className="space-y-2 text-xs">
                {/* Vé chạy */}
                <div className="flex items-center justify-between pb-1">
                  <div>
                    <span className="font-bold text-zinc-900">Vé chạy ({selectedDistance}):</span>
                    <span className="block text-[11px] text-zinc-500">
                      • VĐV: {runnerName || 'Nguyễn Văn A'} • Áo đấu: {shirtType === 'singlet' ? 'Singlet' : 'T-Shirt'} {shirtSize || '--'}{(selectedDistance === '21KM' || selectedDistance === '42KM') && finisherShirtSize ? ` • Áo Finisher: ${finisherShirtSize}` : ''} • Tên BIB: {bibCustomName || runnerName || 'N/A'}
                    </span>
                  </div>
                  <span className="font-bold text-zinc-900">
                    {isKun ? '0 đ' : `${basePrice.toLocaleString('vi-VN')} đ`}
                  </span>
                </div>

                {/* BIB số đẹp */}
                {!isKun && bibExtraTotal > 0 && (
                  <div className="flex items-center justify-between text-zinc-900 pb-1">
                    <div>
                      <span className="font-bold">BIB số đẹp:</span>
                      <span className="block text-[11px] text-zinc-500">
                        • Số đã chọn: #{selectedVipBib || favoriteBibInput}
                      </span>
                    </div>
                    <span className="font-bold">
                      +{bibExtraTotal.toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                )}

                {/* Khách sạn & Xe bus */}
                {!isKun && (hotelTotal + shuttleTotal > 0) && (
                  <div className="flex items-center justify-between text-zinc-800 pb-1">
                    <div>
                      <span className="font-bold">Lưu trú & Di chuyển:</span>
                      <span className="block text-[11px] text-zinc-500">
                        {hotelTotal > 0 && `• Khách sạn: ${hotelTotal.toLocaleString('vi-VN')} đ `}
                        {shuttleTotal > 0 && `• Xe bus (${shuttleBusQty} vé): ${shuttleTotal.toLocaleString('vi-VN')} đ`}
                      </span>
                    </div>
                    <span className="font-bold text-zinc-900">
                      +{(hotelTotal + shuttleTotal).toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                )}

                {/* Merchandise */}
                {!isKun && merchTotal > 0 && (
                  <div className="flex items-center justify-between text-zinc-800 pb-1">
                    <div>
                      <span className="font-bold">Vật phẩm lưu niệm:</span>
                      <span className="block text-[11px] text-zinc-500">
                        {Object.entries(merchQuantities).filter(([, q]) => q > 0).map(([id, q]) => {
                          const it = MERCHANDISE_ITEMS.find((m) => m.id === id);
                          return it ? `${it.name} (x${q})` : '';
                        }).join(', ')}
                      </span>
                    </div>
                    <span className="font-bold text-zinc-900">
                      +{merchTotal.toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                )}

                {/* Chiết khấu đối tượng */}
                {!isKun && discountRate > 0 && (
                  <div className="flex items-center justify-between text-emerald-700 pb-1">
                    <span>• Chiết khấu ưu đãi {selectedCategory === 'fpt' ? 'FPT (-20%)' : selectedCategory === 'b2b' ? `B2B (-${corporateVerifiedData?.discountPercent || 15}%)` : 'Nhóm'}:</span>
                    <span className="font-bold">-{discountAmount.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                {/* Voucher code */}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-700 pb-1">
                    <span>• Mã giảm giá ({appliedCoupon.code}):</span>
                    <span className="font-bold">-{appliedCoupon.discount.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}

                {/* Tổng thanh toán VNĐ và USD (Ảnh 8) */}
                <div className="pt-3 border-t-2 border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-bold text-xs uppercase text-zinc-800">
                    Tổng số tiền cần thanh toán:
                  </span>
                  <div className="text-right">
                    <div className="text-xl font-bold font-mono text-red-600">
                      • {finalTotalAmount.toLocaleString('vi-VN')}đ / ${usdAmount}
                    </div>
                    <div className="text-[10px] text-zinc-500 italic">
                      (Tỷ giá hối đoái có thể dao động)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4.5 Thông tin thanh toán tập trung tại Giỏ hàng */}
            <div className="bg-white border-2 border-zinc-900 rounded-lg p-5 font-mono space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-zinc-700" />
                  <span>{isKun ? 'CỔNG XÁC NHẬN VÉ KUN MIỄN PHÍ' : 'PHƯƠNG THỨC THANH TOÁN TẬP TRUNG TẠI GIỎ HÀNG'}</span>
                </h3>
                <span className="text-[10px] text-zinc-400 uppercase">
                  BẢO MẬT SSL 256-BIT
                </span>
              </div>

              {isKun ? (
                <div className="p-4 bg-zinc-50 border border-zinc-300 rounded text-xs text-zinc-900 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-zinc-900 shrink-0" />
                  <div>
                    <strong>Vé Kun Marathon 1KM hoàn toàn miễn phí (0 VNĐ):</strong> Toàn bộ chi phí tổ chức và race-kit cho bé đã được nhãn hàng sữa lúa mạch Lof Kun tài trợ 100%. Hệ thống sẽ xuất phiếu xác nhận trực tiếp ngay sau khi bấm xác nhận.
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-zinc-50 border border-zinc-300 rounded space-y-2 text-xs">
                  <div className="font-bold text-zinc-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-zinc-900" />
                    <span>Thanh toán tập trung 1 lần duy nhất cho toàn bộ đơn hàng</span>
                  </div>
                  <p className="text-zinc-600 leading-relaxed">
                    Nhằm tối ưu quy trình khi bạn đăng ký nhiều BIB cho bạn bè hoặc nhóm runner, hình thức thanh toán (<strong>Chuyển khoản VietQR tự động 24/7</strong>, <strong>Thẻ ATM Napas</strong>, <strong>Thẻ Visa / Master / JCB quốc tế</strong>, <strong>Ví MoMo / VNPay</strong>) sẽ được chọn <strong>1 lần duy nhất tại trang Giỏ hàng</strong> cho toàn bộ các BIB đã chọn, với thời hạn giữ chỗ <strong>30 phút</strong>.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-zinc-600">
                    <span className="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">QR / Chuyển khoản VietQR 24/7</span>
                    <span className="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">Napas ATM (39 ngân hàng)</span>
                    <span className="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">Visa / Master / JCB</span>
                    <span className="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">Ví MoMo / VNPay</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="p-5 bg-white border-2 border-zinc-900 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded text-xs uppercase text-zinc-700 cursor-pointer w-full sm:w-auto text-center"
              >
                ← Quay lại bước 3
              </button>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                {!isKun && (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleAddThisBibToCart}
                    className="w-full sm:w-auto px-5 py-3 border-2 border-zinc-900 hover:bg-zinc-100 rounded text-xs font-bold uppercase transition-colors cursor-pointer flex items-center justify-center gap-2"
                    title="Lưu gói BIB của VĐV này vào giỏ hàng và mở form để đăng ký tiếp cho người khác"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Lưu vào Giỏ & Đăng ký thêm BIB</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleConfirmReservation}
                  className="w-full sm:w-auto px-8 py-3 bg-zinc-950 hover:bg-black text-white font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang xử lý...</span>
                    </>
                  ) : isKun ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>XÁC NHẬN ĐĂNG KÝ VÉ KUN (0 VNĐ)</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>XÁC NHẬN & TIẾN HÀNH THANH TOÁN →</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================= STEP 5: HOÀN TẤT & GIỮ CHỖ THÀNH CÔNG (TICKET HOLD VIEW) ================= */}
        {currentStep === 5 && (
          <div className="space-y-6">
            
            {/* Success Notification Bar */}
            <div className="bg-white border-2 border-zinc-900 rounded-lg p-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-zinc-950 uppercase">
                    {isKun ? 'ĐÃ ĐĂNG KÝ VÉ KUN MARATHON (1KM) THÀNH CÔNG!' : 'ĐÃ TẠO PHIẾU GIỮ CHỖ BIB THÀNH CÔNG!'}
                  </h3>
                  <p className="text-xs text-zinc-700 mt-0.5">
                    {isKun ? (
                      <>
                        Hệ thống đã xác nhận suất chạy 1KM miễn phí cho bé <strong>{kunKidName}</strong>. Mã QR Check-in Expo đã gửi về email <strong>{kunParentEmail}</strong>.
                      </>
                    ) : (
                      <>
                        Hệ thống đã khóa suất chạy cự ly <strong>{selectedDistance}</strong> cho VĐV <strong>{runnerName}</strong> trong vòng 30 phút.
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Countdown Timer or Free Badge */}
              <div className="bg-zinc-50 border border-zinc-400 px-4 py-2 rounded text-center shrink-0 font-mono shadow-2xs">
                <span className="text-[10px] text-zinc-500 uppercase block">
                  {isKun ? 'TRẠNG THÁI VÉ:' : 'Thời gian giữ chỗ còn:'}
                </span>
                <span className="text-xl font-black text-zinc-950">
                  {isKun ? 'MIỄN PHÍ 100%' : formatTimer(holdTimer)}
                </span>
              </div>
            </div>

            {/* Realistic Wireframe Hold Ticket / BIB Graphic */}
            <div className="max-w-xl mx-auto bg-white border-2 border-zinc-900 rounded-xl overflow-hidden shadow-2xl font-mono relative">
              
              {/* Ticket Top Ribbon */}
              <div className="bg-zinc-950 text-white p-4 flex items-center justify-between border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white text-zinc-950 font-black flex items-center justify-center text-xs">
                    {isKun ? 'KUN' : 'VM'}
                  </div>
                  <div>
                    <div className="font-black text-xs uppercase tracking-tight">
                      {isKun ? `KUN MARATHON ${currentCity.name} 2026` : `VNEXPRESS MARATHON ${currentCity.name} 2026`}
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      {isKun ? 'PHIẾU VÉ ĐIỆN TỬ DÀNH CHO BÉ' : 'PHIẾU XÁC NHẬN GIỮ CHỖ TRỰC TUYẾN'}
                    </div>
                  </div>
                </div>

                <span className="px-2 py-0.5 font-bold text-[10px] rounded uppercase bg-zinc-900 text-white">
                  {isKun ? 'VÉ CHÍNH THỨC' : 'ĐANG GIỮ CHỖ'}
                </span>
              </div>

              {/* Ticket Body */}
              <div className="p-6 space-y-5">
                
                {/* Big BIB display */}
                <div className="border-2 border-dashed border-zinc-300 p-4 rounded text-center bg-zinc-50/50">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest">
                    {isKun ? 'SỐ BIB THI ĐẤU CỦA BÉ (1KM)' : 'SỐ BIB DỰ KIẾN (CHIP AIMS)'}
                  </div>
                  <div className="text-4xl sm:text-5xl font-black tracking-widest text-zinc-950 mt-1">
                    {isKun ? (
                      <>KUN-<span>889</span></>
                    ) : selectedVipBib ? (
                      <span className="text-zinc-950 font-black">{selectedVipBib}</span>
                    ) : (favoriteBibInput && bibSelectionMode === 'favorite') ? (
                      <>{getDistanceBibPrefix(selectedDistance)}<span>{favoriteBibInput}</span></>
                    ) : (
                      <>{getDistanceBibPrefix(selectedDistance)}<span className="text-zinc-400">8889</span></>
                    )}
                  </div>
                  <div className="text-base font-black text-zinc-900 uppercase mt-1">
                    {isKun
                      ? (kunKidBibName.trim() ? kunKidBibName.toUpperCase() : kunKidName)
                      : (bibCustomName.trim() ? bibCustomName.toUpperCase() : runnerName)}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
                    <span className="bg-zinc-900 text-white px-2.5 py-0.5 rounded font-bold">
                      {isKun ? '1KM KUN KIDS' : selectedDistance}
                    </span>
                    <span className="bg-zinc-200 text-zinc-800 px-2.5 py-0.5 rounded font-bold">
                      GIỚI TÍNH: {isKun ? (kunKidGender === 'M' ? 'NAM' : kunKidGender === 'F' ? 'NỮ' : '--') : (gender === 'M' ? 'NAM' : gender === 'F' ? 'NỮ' : '--')}
                    </span>
                    <span className="bg-zinc-900 text-white px-2.5 py-0.5 rounded font-bold">
                      ÁO ĐẤU: {isKun ? (kunKidShirtSize ? kunKidShirtSize.replace('SIZE_', '') : '--') : (shirtSize ? `${shirtType === 'singlet' ? 'Singlet' : 'T-Shirt'} ${shirtSize}` : '--')}
                    </span>
                    {!isKun && (selectedDistance === '21KM' || selectedDistance === '42KM') && finisherShirtSize && (
                      <span className="bg-zinc-800 text-white px-2.5 py-0.5 rounded font-bold">
                        FINISHER: {finisherShirtSize}
                      </span>
                    )}
                  </div>
                </div>

                {/* VĐV Details Matrix */}
                <div className="grid grid-cols-2 gap-3 text-xs bg-zinc-100 p-3.5 rounded border border-zinc-200">
                  {isKun ? (
                    <>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">VĐV Nhí:</span>
                        <strong className="text-zinc-900">{kunKidName}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Ngày sinh của bé:</span>
                        <strong className="text-zinc-900">{kunKidDob || '2018-05-15'}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Phụ huynh / Giám hộ:</span>
                        <strong className="text-zinc-900">{kunParentName} ({kunParentRelationship})</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">SĐT Phụ huynh:</span>
                        <strong className="text-zinc-900">{kunParentPhone || '0912 345 678'}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">CCCD Phụ huynh:</span>
                        <strong className="text-zinc-900">{kunParentIdCard || '079091008899'}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Tài trợ:</span>
                        <strong className="text-zinc-900 font-bold">Lof Kun 100% Free</strong>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Vận động viên:</span>
                        <strong className="text-zinc-900">{runnerName}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Số CCCD / Hộ chiếu:</span>
                        <strong className="text-zinc-900">{idCardNumber || '079091008899'}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Số điện thoại:</span>
                        <strong className="text-zinc-900">{phone || '0912 345 678'}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Email xác nhận:</span>
                        <strong className="text-zinc-900 truncate block">{email || 'runner@vnexpress.vn'}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Nhóm / Câu lạc bộ:</span>
                        <strong className="text-zinc-900">
                          {selectedGroup ? `${selectedGroup.name} (#${selectedGroup.code})` : runningClub || 'VĐV Tự do'}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block">Nhóm máu / Cấp cứu:</span>
                        <strong className="text-zinc-900">{bloodType} ({emergencyPhone || '09xx'})</strong>
                      </div>
                    </>
                  )}
                </div>

                {/* Reservation Code & QR Code placeholder */}
                <div className="border border-zinc-300 p-3 rounded flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">
                      {isKun ? 'Mã vé Kun Marathon:' : 'Mã giữ chỗ:'}
                    </span>
                    <span className="text-sm font-bold text-zinc-900">
                      {isKun ? `#KUN-${currentCity.id.toUpperCase()}-` : `#VM-${currentCity.id.toUpperCase()}-`}
                      {(createdHoldBib?.id || 'HOLD12345').slice(-6)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded text-[11px] font-mono cursor-pointer"
                    >
                      {copiedCode ? '✓ Đã sao chép' : 'Sao chép mã'}
                    </button>
                    <div className="w-10 h-10 bg-zinc-900 text-white flex items-center justify-center rounded">
                      <QrCode className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Amount to pay */}
                <div className="p-3 bg-zinc-900 text-white rounded flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 uppercase block">
                      {isKun ? 'Chi phí vé:' : 'Tổng tiền cần thanh toán:'}
                    </span>
                    <span className="text-lg font-black">
                      {finalTotalAmount.toLocaleString('vi-VN')} VNĐ {isKun && '(MIỄN PHÍ)'}
                    </span>
                  </div>
                  <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-300">
                    {isKun ? 'Tài trợ: Lof Kun' : `Cổng: ${paymentMethod.toUpperCase()}`}
                  </span>
                </div>

              </div>

              {/* Action buttons on Ticket */}
              <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    // Reset to register another BIB
                    handleResetForm();
                    setCurrentStep(1);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 border border-zinc-300 hover:border-zinc-800 bg-white rounded font-mono font-bold uppercase cursor-pointer text-center"
                >
                  + Đăng ký thêm BIB khác
                </button>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="flex-1 sm:flex-none px-6 py-2.5 bg-zinc-950 hover:bg-black text-white rounded font-mono font-bold uppercase transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Xem Giỏ hàng & Thanh toán →</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

      {/* MODAL: PIN VERIFICATION FOR PRIVATE / CORPORATE GROUPS */}
      {privateGroupModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border-2 border-zinc-900 rounded-lg max-w-md w-full p-5 sm:p-6 shadow-2xl font-mono text-xs space-y-4 relative">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-amber-100 border border-amber-300 rounded flex items-center justify-center text-amber-800">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold uppercase text-zinc-950 text-sm">
                    XÁC THỰC MÃ PIN NHÓM KÍN
                  </h3>
                  <span className="text-[10px] text-zinc-500">MÃ NHÓM: #{privateGroupModal.code}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPrivateGroupModal(null);
                  setGroupPasscodeInput('');
                  setGroupPasscodeError('');
                }}
                className="text-zinc-400 hover:text-zinc-900 text-base font-bold cursor-pointer px-1"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-zinc-50 border border-zinc-200 rounded space-y-1">
              <div className="font-bold text-zinc-900 text-sm uppercase">
                {privateGroupModal.name}
              </div>
              <div className="text-[11px] text-zinc-600 flex flex-wrap gap-x-3">
                <span>Đội trưởng: <strong>{privateGroupModal.leaderName}</strong></span>
                <span>•</span>
                <span>Chiết khấu nhóm: <strong>-{privateGroupModal.discountPercent}%</strong></span>
              </div>
              {privateGroupModal.description && (
                <p className="text-[10px] text-zinc-500 font-sans mt-1">
                  {privateGroupModal.description}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-zinc-800 font-bold uppercase text-[11px]">
                Mã PIN bảo mật do Đội trưởng hoặc BTC cung cấp *
              </label>
              <div>
                <input
                  type="password"
                  autoFocus
                  maxLength={10}
                  value={groupPasscodeInput}
                  onChange={(e) => {
                    setGroupPasscodeInput(e.target.value);
                    setGroupPasscodeError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (!groupPasscodeInput.trim()) {
                        setGroupPasscodeError('Vui lòng nhập mã PIN của nhóm');
                        return;
                      }
                      if (privateGroupModal.passcode && groupPasscodeInput.trim() !== privateGroupModal.passcode) {
                        setGroupPasscodeError('Mã PIN không chính xác. Vui lòng kiểm tra lại!');
                        return;
                      }
                      setSelectedGroup(privateGroupModal);
                      setGroupClubName(privateGroupModal.name);
                      setRunningClub(privateGroupModal.name);
                      setRunnerJoinedAsPending(true);
                      setPrivateGroupModal(null);
                      setGroupPasscodeInput('');
                      setGroupPasscodeError('');
                    }
                  }}
                  placeholder="Nhập mã PIN (vd: 2026 hoặc 9999)..."
                  className="w-full p-2.5 bg-zinc-50 border-2 border-zinc-300 rounded text-sm font-mono tracking-widest text-center focus:bg-white focus:border-zinc-900 outline-none"
                />
              </div>
              {groupPasscodeError && (
                <p className="text-red-600 text-[11px] font-bold">
                  ⚠ {groupPasscodeError}
                </p>
              )}
              <p className="text-[10px] text-zinc-500">
                * Đây là nhóm do Ban Tổ Chức hoặc Doanh nghiệp thiết lập riêng. Nếu bạn là thành viên nhưng chưa có mã PIN, vui lòng liên hệ trực tiếp Đội trưởng <strong>{privateGroupModal.leaderName}</strong>{privateGroupModal.leaderPhone ? ` (${privateGroupModal.leaderPhone})` : ''} hoặc Hotline BTC.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => {
                  setPrivateGroupModal(null);
                  setGroupPasscodeInput('');
                  setGroupPasscodeError('');
                }}
                className="px-4 py-2 border border-zinc-300 hover:border-zinc-800 text-zinc-700 rounded font-bold uppercase text-xs cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!groupPasscodeInput.trim()) {
                    setGroupPasscodeError('Vui lòng nhập mã PIN của nhóm');
                    return;
                  }
                  if (privateGroupModal.passcode && groupPasscodeInput.trim() !== privateGroupModal.passcode) {
                    setGroupPasscodeError('Mã PIN không chính xác. Vui lòng kiểm tra lại!');
                    return;
                  }
                  setSelectedGroup(privateGroupModal);
                  setGroupClubName(privateGroupModal.name);
                  setRunningClub(privateGroupModal.name);
                  setRunnerJoinedAsPending(true);
                  setPrivateGroupModal(null);
                  setGroupPasscodeInput('');
                  setGroupPasscodeError('');
                }}
                className="px-5 py-2 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs cursor-pointer shadow-sm"
              >
                Xác nhận gia nhập
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: SIMULATED FPT CORPORATE WEBMAIL INBOX */}
      {fptSimulatedEmailModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border-2 border-zinc-900 rounded-lg max-w-lg w-full p-0 overflow-hidden shadow-2xl font-mono text-xs">
            {/* Outlook / Webmail Header Bar */}
            <div className="bg-zinc-950 text-white px-4 py-3 flex items-center justify-between border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-orange-600 text-white font-black flex items-center justify-center text-xs rounded">
                  F
                </div>
                <div>
                  <div className="font-bold text-xs uppercase tracking-tight flex items-center gap-1.5">
                    <Inbox className="w-3.5 h-3.5 text-orange-400" />
                    <span>FPT CORPORATE WEBMAIL (HỘP THƯ CÔNG VỤ)</span>
                  </div>
                  <div className="text-[10px] text-zinc-400">mail.fpt.com.vn // outlook.office.com</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFptSimulatedEmailModal(null)}
                className="text-zinc-400 hover:text-white text-base font-bold cursor-pointer px-1"
              >
                ✕
              </button>
            </div>

            {/* Email Meta Info */}
            <div className="p-4 bg-zinc-50 border-b border-zinc-200 space-y-1.5">
              <div className="text-zinc-900 font-bold text-sm">
                [XÁC THỰC FPT] Mã OTP đăng ký vé VnExpress Marathon {currentCity.name} 2026
              </div>
              <div className="text-[11px] text-zinc-600 space-y-0.5">
                <div>Từ: <strong className="text-zinc-900">no-reply.marathon@fpt.com</strong> (Hệ thống nhân sự FPT Corp)</div>
                <div>Tới: <strong className="text-zinc-900">{fptSimulatedEmailModal.email}</strong></div>
                <div>Thời gian: <strong>Vừa xong (Hiệu lực: 5 phút)</strong></div>
              </div>
            </div>

            {/* Email Content Body */}
            <div className="p-5 space-y-4 bg-white">
              <div className="text-xs text-zinc-800 space-y-2">
                <p>
                  Kính gửi Cán bộ nhân viên: <strong>{fptSimulatedEmailModal.fullName}</strong>
                </p>
                <p className="text-[11px] text-zinc-600">
                  Đơn vị: <strong>{fptSimulatedEmailModal.unit}</strong> | Mã nhân viên: <strong>{fptSimulatedEmailModal.staffCode}</strong>
                </p>
                <p className="text-[11px] text-zinc-600 leading-relaxed">
                  Bạn đang yêu cầu xác thực email công vụ để kích hoạt chính sách <strong>Ưu đãi nội bộ FPT (-20%)</strong> tham gia giải chạy VnExpress Marathon {currentCity.name} 2026.
                </p>
              </div>

              {/* OTP Highlight Box */}
              <div className="p-4 bg-orange-50 border-2 border-dashed border-orange-300 rounded text-center space-y-1">
                <div className="text-[10px] uppercase tracking-widest text-orange-800 font-bold">
                  MÃ XÁC THỰC OTP CỦA BẠN LÀ
                </div>
                <div className="text-3xl font-black tracking-widest text-orange-600 font-mono">
                  {fptSimulatedEmailModal.otp}
                </div>
                <div className="text-[10px] text-zinc-500">
                  Mã OTP có giá trị sử dụng 1 lần trong vòng 5 phút
                </div>
              </div>

              {/* Anti-cheat disclaimer */}
              <div className="p-3 bg-zinc-100 border border-zinc-200 rounded text-[10px] text-zinc-600 space-y-1 leading-relaxed">
                <div className="font-bold text-zinc-800 uppercase flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3 text-red-600" />
                  <span>Quy định chống gian lận suất chạy nội bộ FPT:</span>
                </div>
                <p>
                  Vé sau khi xác thực sẽ được khóa cố định theo thông tin nhân sự (Họ tên, SĐT, Email công vụ). Ban Tổ Chức sẽ từ chối sang nhượng hoặc thay đổi VĐV thi đấu đối với các suất ưu đãi FPT.
                </p>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFptSimulatedEmailModal(null)}
                className="px-4 py-2 border border-zinc-300 hover:border-zinc-800 text-zinc-700 rounded font-bold uppercase text-xs cursor-pointer"
              >
                Đóng hộp thư
              </button>

              <button
                type="button"
                onClick={() => {
                  setFptInputOtp(fptSimulatedEmailModal.otp);
                  setFptOtpError('');
                  setFptSimulatedEmailModal(null);
                }}
                className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded font-bold uppercase text-xs cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Tự động điền mã OTP ({fptSimulatedEmailModal.otp})</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: LEADER CONSOLE (BẢNG ĐIỀU HÀNH & THANH TOÁN TỔNG CỦA ĐỘI TRƯỞNG) ================= */}
      {leaderConsoleGroup && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-5 backdrop-blur-xs overflow-y-auto animate-in fade-in">
          <div className="bg-white border-2 border-zinc-900 rounded-xl max-w-4xl w-full p-0 overflow-hidden shadow-2xl font-mono text-xs my-auto max-h-[92vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-zinc-950 text-white px-5 py-3.5 flex items-center justify-between border-b border-zinc-800 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-amber-400 text-zinc-950 rounded flex items-center justify-center font-bold">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                    <span>LEADER CONSOLE // {leaderConsoleGroup.name}</span>
                    <span className="text-[10px] bg-zinc-800 text-amber-300 border border-zinc-700 px-2 py-0.5 rounded">
                      MÃ NHÓM: #{leaderConsoleGroup.code}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    Bảng điều hành duyệt danh sách & gom đơn thanh toán tập trung 1 lần của Đội trưởng
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeaderConsoleGroup(null);
                  setLeaderConsoleAuthenticated(false);
                  setLeaderConsolePasscode('');
                  setLeaderConsoleError('');
                  setLeaderBulkCheckoutSuccess(false);
                }}
                className="text-zinc-400 hover:text-white text-lg font-bold cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {/* SCREEN 1: LEADER AUTHENTICATION WITH ADMIN PIN */}
            {!leaderConsoleAuthenticated ? (
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                <div className="max-w-md mx-auto text-center space-y-3">
                  <div className="w-14 h-14 bg-amber-100 border border-amber-300 rounded-full flex items-center justify-center text-amber-800 mx-auto">
                    <Lock className="w-7 h-7" />
                  </div>
                  <h3 className="text-base font-black text-zinc-950 uppercase">
                    XÁC THỰC QUYỀN ĐỘI TRƯỞNG / ADMIN NHÓM
                  </h3>
                  <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                    Khu vực bảo mật dành riêng cho Đội trưởng <strong>{leaderConsoleGroup.leaderName}</strong> (SĐT: {leaderConsoleGroup.leaderPhone || '0912.345.678'}) để kiểm tra, duyệt thành viên quen và loại bỏ người lạ trước khi thanh toán.
                  </p>
                </div>

                <div className="max-w-sm mx-auto space-y-3 bg-zinc-50 border border-zinc-300 p-5 rounded-lg">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-800 uppercase mb-1">
                      Nhập mã PIN Quản trị của Đội trưởng:
                    </label>
                    <input
                      type="password"
                      autoFocus
                      maxLength={10}
                      value={leaderConsolePasscode}
                      onChange={(e) => {
                        setLeaderConsolePasscode(e.target.value);
                        setLeaderConsoleError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleLeaderLogin();
                        }
                      }}
                      placeholder="Nhập mã PIN nhóm (vd: 2026)..."
                      className="w-full p-2.5 bg-white border-2 border-zinc-300 rounded text-center text-sm font-bold tracking-widest focus:border-zinc-900 outline-none"
                    />
                  </div>

                  {leaderConsoleError && (
                    <div className="text-red-600 text-[11px] font-bold">
                      ⚠ {leaderConsoleError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleLeaderLogin}
                    className="w-full py-2.5 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs tracking-wider cursor-pointer shadow-sm transition-colors"
                  >
                    Đăng nhập Quản trị Đội trưởng
                  </button>

                  <div className="pt-2 border-t border-zinc-200 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setLeaderConsolePasscode(leaderConsoleGroup.passcode || '2026');
                        setLeaderConsoleAuthenticated(true);
                      }}
                      className="text-[11px] text-zinc-600 hover:text-black underline cursor-pointer"
                    >
                      ⚡ Đăng nhập nhanh bằng PIN mẫu ({leaderConsoleGroup.passcode || '2026'})
                    </button>
                  </div>
                </div>

                <div className="max-w-md mx-auto p-3 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-600 font-sans leading-relaxed">
                  🛡️ <strong>Chính sách bảo vệ tài chính của Đội trưởng:</strong> Khi các runner dùng mã PIN gia nhập nhóm, họ được ghi nhận ở trạng thái <code>Chờ duyệt (Pending)</code>. Đội trưởng có toàn quyền loại bỏ người lạ để đảm bảo đơn hàng Bulk Checkout của bạn không bị tính tiền oan.
                </div>
              </div>
            ) : leaderBulkCheckoutSuccess ? (
              /* SCREEN 3: BULK CHECKOUT SUCCESS FOR WHOLE GROUP */
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-center font-mono">
                <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-500 rounded-full flex items-center justify-center text-emerald-700 mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded font-bold uppercase tracking-wider">
                    GIAO DỊCH BULK CHECKOUT ĐÃ HOÀN TẤT
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-950 uppercase pt-2">
                    CHỐT DANH SÁCH & THANH TOÁN TỔNG THÀNH CÔNG!
                  </h3>
                  <p className="text-xs text-zinc-600 font-sans max-w-lg mx-auto">
                    Mã đơn tổng nhóm <strong>BULK-VM-2026-{leaderConsoleGroup.code}</strong> cho <strong>{leaderGroupMembers.filter((m) => m.status === 'approved').length} VĐV</strong> đã được ghi nhận vào hệ thống BTC VnExpress Marathon.
                  </p>
                </div>

                <div className="max-w-md mx-auto bg-zinc-50 border border-zinc-300 rounded-lg p-5 text-left space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <span className="text-zinc-500">Câu lạc bộ / Đội nhóm:</span>
                    <strong className="text-zinc-900 uppercase">{leaderConsoleGroup.name}</strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <span className="text-zinc-500">Đội trưởng phụ trách:</span>
                    <strong className="text-zinc-900">{leaderConsoleGroup.leaderName}</strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <span className="text-zinc-500">Số lượng thành viên đã duyệt:</span>
                    <strong className="text-zinc-900">{leaderGroupMembers.filter((m) => m.status === 'approved').length} VĐV</strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <span className="text-zinc-500">Mức chiết khấu áp dụng:</span>
                    <strong className="text-emerald-700 font-black">-{leaderConsoleGroup.discountPercent}% (Giao dịch đơn lẻ)</strong>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-sm font-bold">
                    <span>Tổng tiền thanh toán tổng:</span>
                    <span className="text-base text-zinc-950 font-black">
                      {(
                        leaderGroupMembers
                          .filter((m) => m.status === 'approved')
                          .reduce((sum, m) => sum + (m.price || 990000), 0) * (1 - (leaderConsoleGroup.discountPercent || 10) / 100)
                      ).toLocaleString('vi-VN')} VNĐ
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      alert('Đang tải tệp Excel danh sách VĐV thi đấu và mã vé QR của nhóm...');
                    }}
                    className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs cursor-pointer flex items-center gap-2"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    <span>Xuất danh sách VĐV (Excel / CSV)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLeaderBulkCheckoutSuccess(false)}
                    className="px-4 py-2.5 border border-zinc-300 hover:border-zinc-800 text-zinc-800 rounded font-bold uppercase text-xs cursor-pointer"
                  >
                    Quay lại bảng điều hành
                  </button>
                </div>
              </div>
            ) : (
              /* SCREEN 2: ACTIVE LEADER MANAGEMENT CONSOLE */
              <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
                
                {/* Top Action & Lock Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-50 border border-zinc-300 p-3.5 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase flex items-center gap-1.5 ${
                      leaderConsoleGroup.isLocked
                        ? 'bg-red-100 text-red-800 border border-red-300'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    }`}>
                      {leaderConsoleGroup.isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                      <span>{leaderConsoleGroup.isLocked ? 'CỔNG GIA NHẬP: ĐÃ KHÓA SỔ' : 'CỔNG GIA NHẬP: ĐANG MỞ NHẬN'}</span>
                    </span>

                    <span className="text-[11px] text-zinc-600">
                      Mã PIN nhóm: <strong>{leaderConsoleGroup.passcode || '2026'}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleLockGroup}
                      className={`px-3 py-1.5 rounded text-xs font-bold uppercase cursor-pointer flex items-center gap-1.5 transition-colors ${
                        leaderConsoleGroup.isLocked
                          ? 'bg-zinc-800 text-white hover:bg-zinc-900'
                          : 'bg-white border border-red-300 text-red-700 hover:bg-red-50'
                      }`}
                    >
                      {leaderConsoleGroup.isLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      <span>{leaderConsoleGroup.isLocked ? 'Mở lại cổng gia nhập' : 'Khóa cổng gia nhập ngay'}</span>
                    </button>
                  </div>
                </div>

                {/* KPI Metrics & Official Discount Tier Calculator */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white border border-zinc-300 p-3.5 rounded-lg space-y-1">
                    <span className="text-[10px] text-zinc-500 uppercase block">Thành viên đã duyệt:</span>
                    <div className="text-2xl font-black text-emerald-700">
                      {leaderGroupMembers.filter((m) => m.status === 'approved').length} <span className="text-xs text-zinc-500 font-normal">VĐV</span>
                    </div>
                    <span className="text-[10px] text-zinc-400">Đủ điều kiện thanh toán</span>
                  </div>

                  <div className="bg-white border border-zinc-300 p-3.5 rounded-lg space-y-1">
                    <span className="text-[10px] text-zinc-500 uppercase block">Đang chờ duyệt:</span>
                    <div className="text-2xl font-black text-amber-600">
                      {leaderGroupMembers.filter((m) => m.status === 'pending').length} <span className="text-xs text-zinc-500 font-normal">VĐV</span>
                    </div>
                    <span className="text-[10px] text-zinc-400">Cần Đội trưởng xác nhận</span>
                  </div>

                  <div className="bg-white border border-zinc-300 p-3.5 rounded-lg space-y-1">
                    <span className="text-[10px] text-zinc-500 uppercase block">Mức chiết khấu hiện tại:</span>
                    <div className="text-2xl font-black text-zinc-950">
                      -{leaderConsoleGroup.discountPercent}%
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold">Áp dụng trên đơn tổng</span>
                  </div>

                  <div className="bg-white border border-zinc-300 p-3.5 rounded-lg space-y-1">
                    <span className="text-[10px] text-zinc-500 uppercase block">Bậc tiếp theo:</span>
                    <div className="text-2xl font-black text-zinc-950">
                      {leaderConsoleGroup.discountPercent >= 25 ? 'TỐI ĐA' : `-${leaderConsoleGroup.discountPercent + 5}%`}
                    </div>
                    <span className="text-[10px] text-zinc-500">
                      {leaderConsoleGroup.discountPercent >= 25 ? 'Đã đạt 25% tối đa' : `Cần đạt mốc tiếp theo`}
                    </span>
                  </div>
                </div>

                {/* Anti-cheat disclaimer callout */}
                <div className="p-3 bg-amber-50 border border-amber-300 rounded text-[11px] text-amber-950 flex items-start gap-2 font-sans">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Cơ chế bảo vệ ví tiền của Đội trưởng:</strong> Nếu phát hiện người lạ không quen biết nhập mã PIN vào nhóm, bạn hãy bấm nút <strong>[Loại bỏ ✕]</strong> ngay lập tức. Người bị loại sẽ bị xóa khỏi danh sách và không nằm trong đơn Bulk Checkout của bạn.
                  </div>
                </div>

                {/* Member Roster Header & Search */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-950 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-zinc-700" />
                        <span>DANH SÁCH VẬN ĐỘNG VIÊN TRONG NHÓM ({leaderGroupMembers.length})</span>
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      {leaderGroupMembers.some((m) => m.status === 'pending') && (
                        <button
                          type="button"
                          onClick={handleApproveAllMembers}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs uppercase cursor-pointer flex items-center gap-1"
                        >
                          <CheckSquare className="w-3.5 h-3.5" />
                          <span>Duyệt tất cả ({leaderGroupMembers.filter((m) => m.status === 'pending').length} chờ)</span>
                        </button>
                      )}

                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-2.5" />
                        <input
                          type="text"
                          value={leaderMemberSearch}
                          onChange={(e) => setLeaderMemberSearch(e.target.value)}
                          placeholder="Lọc tên, cự ly, SĐT..."
                          className="pl-8 pr-3 py-1.5 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none w-44 sm:w-56"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Roster Table */}
                  <div className="border border-zinc-300 rounded-lg overflow-x-auto bg-white max-h-72">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-zinc-100 border-b border-zinc-200 text-zinc-700 uppercase font-bold sticky top-0 z-10 text-[10px]">
                        <tr>
                          <th className="py-2 px-2.5 border-r border-zinc-200 w-10 text-center">STT</th>
                          <th className="py-2 px-3 border-r border-zinc-200">Họ và tên VĐV</th>
                          <th className="py-2 px-3 border-r border-zinc-200">Liên hệ & CCCD</th>
                          <th className="py-2 px-2.5 border-r border-zinc-200 text-center">Cự ly</th>
                          <th className="py-2 px-2.5 border-r border-zinc-200 text-center">Size áo</th>
                          <th className="py-2 px-2.5 border-r border-zinc-200 text-center">Tên in BIB</th>
                          <th className="py-2 px-2.5 border-r border-zinc-200 text-center">Trạng thái</th>
                          <th className="py-2 px-3 text-right">Thao tác của Đội trưởng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 text-[11px]">
                        {leaderGroupMembers
                          .filter((m) => {
                            if (!leaderMemberSearch.trim()) return true;
                            const q = leaderMemberSearch.toLowerCase().trim();
                            return (
                              m.runnerName.toLowerCase().includes(q) ||
                              m.distance.toLowerCase().includes(q) ||
                              m.phone.includes(q) ||
                              (m.bibName && m.bibName.toLowerCase().includes(q))
                            );
                          })
                          .map((m, idx) => {
                            const isPending = m.status === 'pending';
                            return (
                              <tr key={m.id} className={isPending ? 'bg-amber-50/60' : 'hover:bg-zinc-50'}>
                                <td className="py-2 px-2.5 border-r border-zinc-200 text-center text-zinc-400">
                                  {idx + 1}
                                </td>
                                <td className="py-2 px-3 border-r border-zinc-200 font-bold text-zinc-950">
                                  <div>{m.runnerName}</div>
                                  <div className="text-[10px] text-zinc-400 font-normal">
                                    Mã VĐV: #{m.id}
                                  </div>
                                </td>
                                <td className="py-2 px-3 border-r border-zinc-200 text-zinc-600">
                                  <div>{m.phone}</div>
                                  <div className="text-[10px] text-zinc-400 truncate max-w-[150px]">{m.email}</div>
                                </td>
                                <td className="py-2 px-2.5 border-r border-zinc-200 text-center font-bold">
                                  <span className="bg-zinc-900 text-white px-1.5 py-0.5 rounded text-[10px]">
                                    {m.distance}
                                  </span>
                                </td>
                                <td className="py-2 px-2.5 border-r border-zinc-200 text-center font-bold text-zinc-700">
                                  {m.shirtSize}
                                </td>
                                <td className="py-2 px-2.5 border-r border-zinc-200 text-center font-bold text-zinc-900">
                                  {m.bibName || '—'}
                                </td>
                                <td className="py-2 px-2.5 border-r border-zinc-200 text-center">
                                  {isPending ? (
                                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-amber-100 text-amber-900 border border-amber-300">
                                      CHỜ DUYỆT
                                    </span>
                                  ) : (
                                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300">
                                      ĐÃ DUYỆT ✓
                                    </span>
                                  )}
                                </td>
                                <td className="py-2 px-3 text-right">
                                  <div className="flex items-center justify-end gap-1.5">
                                    {isPending ? (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => handleApproveMember(m.id)}
                                          className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold uppercase cursor-pointer flex items-center gap-1"
                                          title="Duyệt VĐV này vào danh sách thanh toán của đoàn"
                                        >
                                          <UserCheck className="w-3 h-3" />
                                          <span>Duyệt ✓</span>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleRejectMember(m.id)}
                                          className="px-2 py-1 bg-red-100 hover:bg-red-200 text-red-800 border border-red-300 rounded text-[10px] font-bold uppercase cursor-pointer flex items-center gap-1"
                                          title="Loại bỏ người lạ để tránh Đội trưởng phải trả tiền oan"
                                        >
                                          <UserX className="w-3 h-3" />
                                          <span>Loại ✕</span>
                                        </button>
                                      </>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => handleRejectMember(m.id)}
                                        className="text-[10px] text-zinc-400 hover:text-red-700 underline cursor-pointer"
                                      >
                                        Xóa khỏi nhóm
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Bulk Financial Settlement & Checkout Action */}
                <div className="bg-zinc-950 text-white p-4 sm:p-5 rounded-lg space-y-3 font-mono">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
                    <div>
                      <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                        QUYẾT TOÁN TỔNG CHO TOÀN BỘ NHÓM (BULK CHECKOUT)
                      </div>
                      <div className="text-[11px] text-zinc-400 font-sans mt-0.5">
                        Áp dụng chiết khấu <strong>-{leaderConsoleGroup.discountPercent}%</strong> cho toàn bộ <strong>{leaderGroupMembers.filter((m) => m.status === 'approved').length} VĐV đã duyệt</strong> trên 1 giao dịch tập trung duy nhất.
                      </div>
                    </div>

                    <div className="text-right sm:text-right shrink-0">
                      <div className="text-[10px] text-zinc-400 uppercase">Tổng tiền Đội trưởng thanh toán:</div>
                      <div className="text-2xl font-black text-amber-400">
                        {(
                          leaderGroupMembers
                            .filter((m) => m.status === 'approved')
                            .reduce((sum, m) => sum + (m.price || 990000), 0) * (1 - (leaderConsoleGroup.discountPercent || 10) / 100)
                        ).toLocaleString('vi-VN')} VNĐ
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <span className="text-[10px] text-zinc-400 font-sans">
                      * Bấm xác nhận sẽ khóa toàn bộ danh sách thành viên hiện tại và tạo phiếu thanh toán tổng (VietQR / Napas / Chuyển khoản Doanh nghiệp).
                    </span>

                    <button
                      type="button"
                      disabled={leaderGroupMembers.filter((m) => m.status === 'approved').length === 0}
                      onClick={() => setLeaderBulkCheckoutSuccess(true)}
                      className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black uppercase text-xs rounded transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md disabled:opacity-50 shrink-0"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>XÁC NHẬN CHỐT DANH SÁCH & THANH TOÁN TỔNG ({leaderGroupMembers.filter((m) => m.status === 'approved').length} VĐV)</span>
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* Modal Footer */}
            <div className="bg-zinc-100 border-t border-zinc-300 px-5 py-3 flex items-center justify-between text-zinc-600 text-[11px] shrink-0">
              <span>Hệ thống quản lý nhóm VnExpress Marathon 2026 // Quy chế bảo vệ Đội trưởng</span>
              <button
                type="button"
                onClick={() => {
                  setLeaderConsoleGroup(null);
                  setLeaderConsoleAuthenticated(false);
                  setLeaderConsolePasscode('');
                  setLeaderConsoleError('');
                  setLeaderBulkCheckoutSuccess(false);
                }}
                className="px-3 py-1 bg-white border border-zinc-300 hover:border-zinc-800 text-zinc-800 rounded font-bold uppercase text-[10px] cursor-pointer"
              >
                Đóng
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Discreet Minimalist Test Button */}
      <div className="fixed bottom-3 right-3 z-30 opacity-70 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={handleQuickAutofill}
          className="px-2 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-500 hover:text-black font-mono text-[10px] rounded cursor-pointer transition-colors shadow-2xs flex items-center gap-1"
          title="Tự động điền dữ liệu mẫu (Dành cho kiểm thử)"
        >
          <Zap className="w-2.5 h-2.5 text-zinc-500" />
          <span>Test fill</span>
        </button>
      </div>

    </div>
  );
};
