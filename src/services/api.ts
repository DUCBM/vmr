/**
 * ============================================================================
 * INDEPENDENT API SERVICE LAYER (Frontend API Layer)
 * Giả lập toàn bộ các cuộc gọi API bằng async Promise & setTimeout (300ms).
 * 
 * HƯỚNG DẪN DÀNH CHO BACKEND LARAVEL / PHP 8:
 * Khi xuất code sang VS Code và kết nối với Laravel Backend:
 * 1. Đổi BASE_URL thành domain API Laravel của bạn (vd: 'http://localhost:8000/api/v1').
 * 2. Thay thế logic `simulateApiDelay` bên trong các hàm bằng `fetch(url)` hoặc `axios.get/post`.
 * 3. Mỗi hàm bên dưới đều đã được chú thích sẵn Route Laravel tương ứng (Route::get/post...).
 * ============================================================================
 */

import {
  EVENT_CITIES,
  SPONSORS_DATA,
  MOCK_RUNNERS,
  PRICING_DATA,
  NEWS_DATA,
  TIMELINE_EVENTS,
  PHOTO_GALLERY_ITEMS,
  EXPO_RACEKIT_CONFIG,
  TICKET_ROADMAP_MILESTONES,
  RUNNER_KIT_BENEFITS,
  REGISTRATION_POLICIES,
  MOCK_USER_PROFILES,
  MERCHANDISE_ADDONS,
  MOCK_CHECKIN_DATA,
  CheckinRecord,
  INITIAL_REGISTERED_BIBS,
  INITIAL_UNPAID_BIBS,
  INITIAL_CART_ITEMS,
  MOCK_RUNNING_GROUPS,
  GROUP_DISCOUNT_TIERS,
  calculateGroupDiscount,
  MOCK_GROUP_MEMBERS,
  MOCK_CORPORATE_GIFT_CODES,
} from '../data/mockData';

import {
  MarathonEventCity,
  RunnerRank,
  PricingTier,
  NewsItem,
  TimelineEvent,
  UserProfile,
  RegisteredBibItem,
  UnpaidBibItem,
  CartItem,
  AddonItem,
  RunningGroup,
  GroupDiscountTier,
  GroupMember,
  CorporateGiftCode,
  FptStaffVerification,
  KunKidsRegistration,
} from '../types';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  status: number;
}

// Giả lập độ trễ mạng mạng 300ms (theo yêu cầu đề bài)
const SIMULATED_DELAY_MS = 300;

const delay = (ms: number = SIMULATED_DELAY_MS) => 
  new Promise((resolve) => setTimeout(resolve, ms));

// Helper lưu trạng thái động vào LocalStorage để khi người dùng tương tác,
// dữ liệu được giữ lại mượt mà không cần server thực.
const getStoredData = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const setStoredData = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

/**
 * ============================================================================
 * API SERVICE OBJECT
 * ============================================================================
 */
export const api = {
  /**
   * 1. SỰ KIỆN & CÁC GIẢI CHẠY (EVENTS)
   * Laravel: 
   * Route::get('/api/v1/events', [EventController::class, 'index']);
   * Route::get('/api/v1/events/{id}', [EventController::class, 'show']);
   */
  events: {
    async getAll(): Promise<ApiResponse<MarathonEventCity[]>> {
      await delay();
      return {
        data: [...EVENT_CITIES],
        success: true,
        status: 200,
        message: 'Lấy danh sách các giải marathon thành công',
      };
    },

    async getById(id: string): Promise<ApiResponse<MarathonEventCity | undefined>> {
      await delay();
      const city = EVENT_CITIES.find((c) => c.id === id);
      return {
        data: city,
        success: !!city,
        status: city ? 200 : 404,
        message: city ? 'Thành công' : 'Không tìm thấy giải đấu',
      };
    },
  },

  /**
   * 2. TIN TỨC & BÀI BÁO (NEWS)
   * Laravel:
   * Route::get('/api/v1/news', [NewsController::class, 'index']);
   * Route::get('/api/v1/news/{id}', [NewsController::class, 'show']);
   */
  news: {
    async getAll(): Promise<ApiResponse<NewsItem[]>> {
      await delay();
      return {
        data: [...NEWS_DATA],
        success: true,
        status: 200,
      };
    },

    async getById(id: string): Promise<ApiResponse<NewsItem | undefined>> {
      await delay();
      const item = NEWS_DATA.find((n) => n.id === id);
      return {
        data: item,
        success: !!item,
        status: item ? 200 : 404,
      };
    },
  },

  /**
   * 3. BẢNG XẾP HẠNG (LEADERBOARD)
   * Laravel:
   * Route::get('/api/v1/leaderboard', [LeaderboardController::class, 'index']);
   */
  leaderboard: {
    async getResults(params?: {
      distance?: string;
      gender?: 'M' | 'F' | 'ALL';
      search?: string;
    }): Promise<ApiResponse<RunnerRank[]>> {
      await delay();
      let results = [...MOCK_RUNNERS];

      if (params?.distance) {
        results = results.filter((r) => r.distance === params.distance);
      }

      if (params?.gender && params.gender !== 'ALL') {
        results = results.filter((r) => r.gender === params.gender);
      }

      if (params?.search && params.search.trim() !== '') {
        const query = params.search.toLowerCase().trim();
        results = results.filter(
          (r) =>
            r.name.toLowerCase().includes(query) ||
            r.bib.toLowerCase().includes(query)
        );
      }

      return {
        data: results,
        success: true,
        status: 200,
      };
    },
  },

  /**
   * 4. TRA CỨU VẬN ĐỘNG VIÊN & KẾT QUẢ CÁ NHÂN (RUNNERS SEARCH)
   * Laravel:
   * Route::get('/api/v1/runners/search', [RunnerController::class, 'search']);
   */
  runners: {
    async search(query: string): Promise<ApiResponse<RunnerRank | null>> {
      await delay();
      const clean = query.trim().toLowerCase();
      if (!clean) {
        return { data: null, success: false, status: 400, message: 'Vui lòng nhập BIB hoặc Tên' };
      }

      const found = MOCK_RUNNERS.find(
        (r) => r.bib.toLowerCase() === clean || r.name.toLowerCase().includes(clean)
      );

      return {
        data: found || null,
        success: !!found,
        status: found ? 200 : 404,
        message: found ? 'Đã tìm thấy vận động viên' : 'Không tìm thấy kết quả phù hợp',
      };
    },
  },

  /**
   * 5. THƯ VIỆN HÌNH ẢNH (PHOTOS)
   * Laravel:
   * Route::get('/api/v1/photos', [PhotoController::class, 'index']);
   */
  photos: {
    async getAll(params?: { category?: string; search?: string }): Promise<ApiResponse<typeof PHOTO_GALLERY_ITEMS>> {
      await delay();
      let items = [...PHOTO_GALLERY_ITEMS];

      if (params?.category && params.category !== 'Tất cả') {
        items = items.filter((p) => p.category === params.category);
      }

      if (params?.search && params.search.trim()) {
        const q = params.search.toLowerCase().trim();
        items = items.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.tag.toLowerCase().includes(q) ||
            p.folderCode.toLowerCase().includes(q)
        );
      }

      return {
        data: items,
        success: true,
        status: 200,
      };
    },
  },

  /**
   * 6. GIÁ VÉ, LỘ TRÌNH & QUYỀN LỢI (PRICING & PACKAGES)
   * Laravel:
   * Route::get('/api/v1/pricing/tiers', [PricingController::class, 'tiers']);
   * Route::get('/api/v1/pricing/roadmap', [PricingController::class, 'roadmap']);
   * Route::get('/api/v1/pricing/benefits', [PricingController::class, 'benefits']);
   */
  pricing: {
    async getTiers(): Promise<ApiResponse<PricingTier[]>> {
      await delay();
      return { data: [...PRICING_DATA], success: true, status: 200 };
    },

    async getRoadmap(): Promise<ApiResponse<typeof TICKET_ROADMAP_MILESTONES>> {
      await delay();
      return { data: [...TICKET_ROADMAP_MILESTONES], success: true, status: 200 };
    },

    async getBenefits(): Promise<ApiResponse<typeof RUNNER_KIT_BENEFITS>> {
      await delay();
      return { data: [...RUNNER_KIT_BENEFITS], success: true, status: 200 };
    },

    async getPolicies(): Promise<ApiResponse<typeof REGISTRATION_POLICIES>> {
      await delay();
      return { data: [...REGISTRATION_POLICIES], success: true, status: 200 };
    },

    async getAddons(): Promise<ApiResponse<AddonItem[]>> {
      await delay();
      return { data: [...MERCHANDISE_ADDONS], success: true, status: 200 };
    },
  },

  /**
   * 7. LỊCH TRÌNH THI ĐẤU (TIMELINE)
   * Laravel:
   * Route::get('/api/v1/timeline', [TimelineController::class, 'index']);
   */
  timeline: {
    async getSchedule(): Promise<ApiResponse<TimelineEvent[]>> {
      await delay();
      return { data: [...TIMELINE_EVENTS], success: true, status: 200 };
    },
  },

  /**
   * 8. NHÀ TÀI TRỢ & ĐỐI TÁC (SPONSORS)
   * Laravel:
   * Route::get('/api/v1/sponsors', [SponsorController::class, 'index']);
   */
  sponsors: {
    async getAll(): Promise<ApiResponse<typeof SPONSORS_DATA>> {
      await delay();
      return { data: { ...SPONSORS_DATA }, success: true, status: 200 };
    },
  },

  /**
   * 9. CẤU HÌNH PHÁT RACEKIT EXPO (EXPO CONFIG)
   * Laravel:
   * Route::get('/api/v1/expo/config', [ExpoController::class, 'config']);
   */
  expo: {
    async getConfig(): Promise<ApiResponse<typeof EXPO_RACEKIT_CONFIG>> {
      await delay();
      return { data: { ...EXPO_RACEKIT_CONFIG }, success: true, status: 200 };
    },
  },

  /**
   * 10. TRA CỨU CHECK-IN EXPO (CHECKIN LOOKUP)
   * Laravel:
   * Route::get('/api/v1/checkin/lookup', [CheckinController::class, 'lookup']);
   */
  checkin: {
    async lookup(query: string): Promise<ApiResponse<CheckinRecord | null>> {
      await delay();
      const q = query.trim().toLowerCase();
      if (!q) {
        return { data: null, success: false, status: 400, message: 'Vui lòng nhập BIB hoặc CCCD' };
      }

      const match = MOCK_CHECKIN_DATA.find(
        (c) =>
          c.bib.toLowerCase() === q ||
          c.idCard.toLowerCase() === q ||
          c.name.toLowerCase().includes(q)
      );

      return {
        data: match || null,
        success: !!match,
        status: match ? 200 : 404,
        message: match ? 'Tìm thấy thông tin vận động viên' : 'Không tìm thấy hồ sơ đăng ký hợp lệ',
      };
    },
  },

  /**
   * 11. XÁC THỰC NGƯỜI DÙNG (AUTHENTICATION)
   * Laravel:
   * Route::post('/api/v1/auth/login', [AuthController::class, 'login']);
   * Route::post('/api/v1/auth/register', [AuthController::class, 'register']);
   * Route::get('/api/v1/auth/me', [AuthController::class, 'me']);
   * Route::post('/api/v1/auth/logout', [AuthController::class, 'logout']);
   */
  auth: {
    async login(identifier: string, _password?: string): Promise<ApiResponse<UserProfile>> {
      await delay();
      const clean = identifier.trim().toLowerCase();

      // Tìm kiếm theo email, phone hoặc lấy profile mẫu đầu tiên
      const found = MOCK_USER_PROFILES.find(
        (u) =>
          u.email.toLowerCase() === clean ||
          u.phone.replace(/\D/g, '') === clean.replace(/\D/g, '')
      );

      const user = found || {
        ...MOCK_USER_PROFILES[0],
        email: clean.includes('@') ? clean : 'runner@vnexpress.vn',
        name: clean.includes('@') ? clean.split('@')[0].toUpperCase() : 'VẬN ĐỘNG VIÊN',
      };

      setStoredData('vm_current_user', user);

      return {
        data: user,
        success: true,
        status: 200,
        message: 'Đăng nhập thành công',
      };
    },

    async register(userData: Partial<UserProfile>): Promise<ApiResponse<UserProfile>> {
      await delay();
      const newUser: UserProfile = {
        id: `user_${Date.now()}`,
        name: userData.name || 'Runner Mới',
        email: userData.email || 'runner@vnexpress.net',
        phone: userData.phone || '0901234567',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
        tier: 'Standard',
        completedRaces: 0,
        club: userData.club || 'Chưa tham gia CLB',
        qrCode: `VM-NEW-${Date.now().toString().slice(-6)}`,
      };

      setStoredData('vm_current_user', newUser);

      return {
        data: newUser,
        success: true,
        status: 201,
        message: 'Đăng ký tài khoản thành công',
      };
    },

    async getCurrentUser(): Promise<ApiResponse<UserProfile | null>> {
      await delay(100);
      const user = getStoredData<UserProfile | null>('vm_current_user', MOCK_USER_PROFILES[0]);
      return {
        data: user,
        success: true,
        status: 200,
      };
    },

    async logout(): Promise<ApiResponse<boolean>> {
      await delay();
      localStorage.removeItem('vm_current_user');
      return {
        data: true,
        success: true,
        status: 200,
        message: 'Đã đăng xuất',
      };
    },
  },

  /**
   * 12. QUẢN LÝ BIB & ĐĂNG KÝ GIẢI (REGISTRATIONS)
   * Laravel:
   * Route::get('/api/v1/registrations/paid', [RegistrationController::class, 'getPaidBibs']);
   * Route::get('/api/v1/registrations/unpaid', [RegistrationController::class, 'getUnpaidBibs']);
   * Route::post('/api/v1/registrations', [RegistrationController::class, 'store']);
   * Route::post('/api/v1/registrations/pay', [RegistrationController::class, 'pay']);
   */
  registrations: {
    async getPaidBibs(): Promise<ApiResponse<RegisteredBibItem[]>> {
      await delay();
      const data = getStoredData<RegisteredBibItem[]>('vm_registered_bibs', INITIAL_REGISTERED_BIBS);
      return { data, success: true, status: 200 };
    },

    async getUnpaidBibs(): Promise<ApiResponse<UnpaidBibItem[]>> {
      await delay();
      const data = getStoredData<UnpaidBibItem[]>('vm_unpaid_bibs', INITIAL_UNPAID_BIBS);
      return { data, success: true, status: 200 };
    },

    async createUnpaidBib(itemData: Partial<UnpaidBibItem>): Promise<ApiResponse<UnpaidBibItem>> {
      await delay();
      const current = getStoredData<UnpaidBibItem[]>('vm_unpaid_bibs', INITIAL_UNPAID_BIBS);
      const newBib: UnpaidBibItem = {
        id: `unpaid_bib_${Date.now()}`,
        runnerName: itemData.runnerName || 'Nguyễn Hoàng Long',
        bibName: itemData.bibName || '',
        distance: itemData.distance || '21KM',
        category: itemData.category || 'individual',
        gender: itemData.gender || 'M',
        shirtType: itemData.shirtType || 'tshirt',
        shirtSize: itemData.shirtSize || 'L',
        finisherShirtSize: itemData.finisherShirtSize || '',
        price: itemData.price || 890000,
        totalAmount: itemData.totalAmount || itemData.price || 890000,
        registrationTime: new Date().toLocaleString('vi-VN'),
        expiresAt: '29:59',
        selected: true,
        selectedVipBib: itemData.selectedVipBib,
        vipBibPrice: itemData.vipBibPrice,
        selectedHotelName: itemData.selectedHotelName,
        hotelRoomType: itemData.hotelRoomType,
        hotelPrice: itemData.hotelPrice,
        shuttleBusQty: itemData.shuttleBusQty,
        shuttleBusPrice: itemData.shuttleBusPrice,
        merchItems: itemData.merchItems || [],
      };

      const updated = [newBib, ...current];
      setStoredData('vm_unpaid_bibs', updated);

      return {
        data: newBib,
        success: true,
        status: 201,
        message: 'Đã tạo phiếu đăng ký giữ chỗ thành công',
      };
    },

    async payBibs(bibIds: string[]): Promise<ApiResponse<RegisteredBibItem[]>> {
      await delay();
      const unpaid = getStoredData<UnpaidBibItem[]>('vm_unpaid_bibs', INITIAL_UNPAID_BIBS);
      const paid = getStoredData<RegisteredBibItem[]>('vm_registered_bibs', INITIAL_REGISTERED_BIBS);

      const itemsToPay = unpaid.filter((item) => bibIds.includes(item.id));
      const remainingUnpaid = unpaid.filter((item) => !bibIds.includes(item.id));

      const newPaidItems: RegisteredBibItem[] = itemsToPay.map((item, index) => {
        const defaultPrefix = item.distance === '5KM' ? '5' : (item.distance === '10KM' || item.distance === '6KM') ? '6' : item.distance === '21KM' ? '8' : '9';
        const officialBibNum = item.selectedVipBib ? item.selectedVipBib : `${defaultPrefix}${Math.floor(1000 + Math.random() * 9000)}`;
        return {
          id: `reg_bib_${Date.now()}_${index}`,
          bibNumber: officialBibNum,
          runnerName: item.runnerName,
          distance: item.distance,
          raceName: 'VnExpress Marathon Nha Trang 2026',
          raceDate: '23/08/2026',
          shirtSize: `${item.shirtSize}${item.shirtType === 'singlet' ? ' (Singlet)' : ''}`,
          registrationDate: new Date().toLocaleDateString('vi-VN'),
          qrCode: `VMNT-2026-BIB-${Math.floor(10000 + Math.random() * 90000)}`,
          pricePaid: item.totalAmount || item.price,
          status: 'confirmed',
        };
      });

      const updatedPaid = [...newPaidItems, ...paid];
      setStoredData('vm_unpaid_bibs', remainingUnpaid);
      setStoredData('vm_registered_bibs', updatedPaid);

      return {
        data: updatedPaid,
        success: true,
        status: 200,
        message: 'Thanh toán thành công! BIB đã được phát hành.',
      };
    },

    async deleteUnpaidBib(bibId: string): Promise<ApiResponse<boolean>> {
      await delay();
      const unpaid = getStoredData<UnpaidBibItem[]>('vm_unpaid_bibs', INITIAL_UNPAID_BIBS);
      const updated = unpaid.filter((item) => item.id !== bibId);
      setStoredData('vm_unpaid_bibs', updated);
      return { data: true, success: true, status: 200 };
    },
  },

  /**
   * 13. GIỎ HÀNG & PHỤ KIỆN (CART & ADDONS)
   * Laravel:
   * Route::get('/api/v1/cart', [CartController::class, 'index']);
   * Route::post('/api/v1/cart/items', [CartController::class, 'addItem']);
   * Route::delete('/api/v1/cart/items/{id}', [CartController::class, 'removeItem']);
   * Route::post('/api/v1/cart/checkout', [OrderController::class, 'checkout']);
   */
  cart: {
    async getItems(): Promise<ApiResponse<CartItem[]>> {
      await delay();
      const data = getStoredData<CartItem[]>('vm_cart_items', INITIAL_CART_ITEMS);
      return { data, success: true, status: 200 };
    },

    async addItem(item: CartItem): Promise<ApiResponse<CartItem[]>> {
      await delay();
      const items = getStoredData<CartItem[]>('vm_cart_items', INITIAL_CART_ITEMS);
      const existing = items.find((i) => i.id === item.id);
      let updated: CartItem[];

      if (existing) {
        updated = items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i
        );
      } else {
        updated = [...items, { ...item, quantity: item.quantity || 1 }];
      }

      setStoredData('vm_cart_items', updated);
      return { data: updated, success: true, status: 200 };
    },

    async removeItem(itemId: string): Promise<ApiResponse<CartItem[]>> {
      await delay();
      const items = getStoredData<CartItem[]>('vm_cart_items', INITIAL_CART_ITEMS);
      const updated = items.filter((i) => i.id !== itemId);
      setStoredData('vm_cart_items', updated);
      return { data: updated, success: true, status: 200 };
    },

    async clear(): Promise<ApiResponse<boolean>> {
      await delay();
      localStorage.removeItem('vm_cart_items');
      return { data: true, success: true, status: 200 };
    },

    async checkout(orderData: any): Promise<ApiResponse<{ orderId: string; total: number }>> {
      await delay(500); // 500ms để người dùng thấy animation xử lý đơn hàng
      const orderId = `VM-ORDER-${Date.now().toString().slice(-8)}`;
      localStorage.removeItem('vm_cart_items');

      return {
        data: {
          orderId,
          total: orderData?.total || 0,
        },
        success: true,
        status: 200,
        message: 'Đơn hàng đã được thanh toán và lưu vào hệ thống!',
      };
    },
  },

  /**
   * 14. QUẢN LÝ NHÓM & CÂU LẠC BỘ (RUNNING GROUPS)
   * Laravel:
   * Route::get('/api/v1/groups', [GroupController::class, 'index']);
   * Route::get('/api/v1/groups/{id}', [GroupController::class, 'show']);
   * Route::post('/api/v1/groups', [GroupController::class, 'store']);
   */
  groups: {
    async getAll(params?: { search?: string; cityId?: string }): Promise<ApiResponse<RunningGroup[]>> {
      await delay();
      const stored = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      let list = [...stored];

      if (params?.search && params.search.trim()) {
        const q = params.search.toLowerCase().trim();
        list = list.filter(
          (g) =>
            g.name.toLowerCase().includes(q) ||
            g.code.toLowerCase().includes(q) ||
            g.leaderName.toLowerCase().includes(q)
        );
      }

      return {
        data: list,
        success: true,
        status: 200,
        message: 'Lấy danh sách nhóm thành công',
      };
    },

    async getById(idOrCode: string): Promise<ApiResponse<RunningGroup | null>> {
      await delay();
      const stored = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const clean = idOrCode.toLowerCase().trim();
      const found = stored.find(
        (g) => g.id.toLowerCase() === clean || g.code.toLowerCase() === clean
      );

      return {
        data: found || null,
        success: !!found,
        status: found ? 200 : 404,
        message: found ? 'Tìm thấy thông tin nhóm' : 'Không tìm thấy nhóm phù hợp',
      };
    },

    async create(data: Partial<RunningGroup>): Promise<ApiResponse<RunningGroup>> {
      await delay();
      const stored = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const codePrefix = (data.name || 'CLB').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 5) || 'CLB';
      const newGroup: RunningGroup = {
        id: `grp_${Date.now()}`,
        name: data.name || 'Câu Lạc Bộ Mới',
        code: data.code || `VM-${codePrefix}-${Math.floor(100 + Math.random() * 900)}`,
        leaderName: data.leaderName || 'Trưởng nhóm',
        leaderPhone: data.leaderPhone || '',
        leaderEmail: data.leaderEmail || '',
        memberCount: 1, // VĐV tạo nhóm là thành viên #1
        approvedCount: 1,
        pendingCount: 0,
        targetCount: data.targetCount || 30,
        discountPercent: 0,
        isPrivate: true, // Tất cả các nhóm đều được bảo vệ bằng PIN
        isLocked: false,
        paymentMode: 'leader_bulk',
        passcode: data.passcode || '1234',
        cityId: data.cityId || 'nhatrang',
        description: data.description || 'Nhóm thành lập tham gia giải chạy.',
      };

      const updated = [newGroup, ...stored];
      setStoredData('vm_running_groups', updated);

      return {
        data: newGroup,
        success: true,
        status: 201,
        message: 'Đã tạo nhóm thành công!',
      };
    },

    // Lấy danh sách thành viên trong nhóm (bao gồm Approved và Pending)
    async getMembers(groupId: string): Promise<ApiResponse<GroupMember[]>> {
      await delay(250);
      const storedMembers = getStoredData<GroupMember[]>('vm_group_members', MOCK_GROUP_MEMBERS);
      const members = storedMembers.filter((m) => m.groupId === groupId);
      return {
        data: members,
        success: true,
        status: 200,
        message: 'Lấy danh sách thành viên thành công',
      };
    },

    // Đội trưởng duyệt thành viên vào danh sách chính thức
    async approveMember(groupId: string, memberId: string): Promise<ApiResponse<GroupMember[]>> {
      await delay(200);
      const storedMembers = getStoredData<GroupMember[]>('vm_group_members', MOCK_GROUP_MEMBERS);
      const updated = storedMembers.map((m) =>
        m.id === memberId && m.groupId === groupId ? { ...m, status: 'approved' as const } : m
      );
      setStoredData('vm_group_members', updated);

      // Cập nhật lại số lượng và % chiết khấu cho nhóm
      const groupMembers = updated.filter((m) => m.groupId === groupId);
      const approvedCount = groupMembers.filter((m) => m.status === 'approved').length;
      const newDiscount = calculateGroupDiscount(approvedCount);

      const storedGroups = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const updatedGroups = storedGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              memberCount: groupMembers.length,
              approvedCount,
              pendingCount: groupMembers.length - approvedCount,
              discountPercent: newDiscount,
            }
          : g
      );
      setStoredData('vm_running_groups', updatedGroups);

      return {
        data: groupMembers,
        success: true,
        status: 200,
        message: 'Đã duyệt thành viên vào danh sách thanh toán của nhóm!',
      };
    },

    // Đội trưởng từ chối / loại bỏ thành viên (Chống người lạ chui vào làm mất tiền Đội trưởng)
    async rejectMember(groupId: string, memberId: string): Promise<ApiResponse<GroupMember[]>> {
      await delay(200);
      const storedMembers = getStoredData<GroupMember[]>('vm_group_members', MOCK_GROUP_MEMBERS);
      const updated = storedMembers.filter((m) => !(m.id === memberId && m.groupId === groupId));
      setStoredData('vm_group_members', updated);

      const groupMembers = updated.filter((m) => m.groupId === groupId);
      const approvedCount = groupMembers.filter((m) => m.status === 'approved').length;
      const newDiscount = calculateGroupDiscount(approvedCount);

      const storedGroups = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const updatedGroups = storedGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              memberCount: groupMembers.length,
              approvedCount,
              pendingCount: groupMembers.length - approvedCount,
              discountPercent: newDiscount,
            }
          : g
      );
      setStoredData('vm_running_groups', updatedGroups);

      return {
        data: groupMembers,
        success: true,
        status: 200,
        message: 'Đã loại bỏ thành viên khỏi danh sách nhóm!',
      };
    },

    // Đội trưởng duyệt nhanh tất cả các thành viên đang chờ
    async approveAll(groupId: string): Promise<ApiResponse<GroupMember[]>> {
      await delay(250);
      const storedMembers = getStoredData<GroupMember[]>('vm_group_members', MOCK_GROUP_MEMBERS);
      const updated = storedMembers.map((m) =>
        m.groupId === groupId ? { ...m, status: 'approved' as const } : m
      );
      setStoredData('vm_group_members', updated);

      const groupMembers = updated.filter((m) => m.groupId === groupId);
      const approvedCount = groupMembers.length;
      const newDiscount = calculateGroupDiscount(approvedCount);

      const storedGroups = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const updatedGroups = storedGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              memberCount: approvedCount,
              approvedCount,
              pendingCount: 0,
              discountPercent: newDiscount,
            }
          : g
      );
      setStoredData('vm_running_groups', updatedGroups);

      return {
        data: groupMembers,
        success: true,
        status: 200,
        message: 'Đã duyệt toàn bộ danh sách thành viên!',
      };
    },

    // Đội trưởng khóa hoặc mở lại cổng gia nhập nhóm
    async toggleLock(groupId: string): Promise<ApiResponse<RunningGroup | null>> {
      await delay(200);
      const storedGroups = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const targetIndex = storedGroups.findIndex((g) => g.id === groupId);
      if (targetIndex === -1) {
        return { data: null, success: false, status: 404, message: 'Không tìm thấy nhóm' };
      }
      const current = storedGroups[targetIndex];
      const updatedGroup: RunningGroup = { ...current, isLocked: !current.isLocked };
      storedGroups[targetIndex] = updatedGroup;
      setStoredData('vm_running_groups', storedGroups);

      return {
        data: updatedGroup,
        success: true,
        status: 200,
        message: updatedGroup.isLocked ? 'Đã khóa nhóm, không nhận thêm thành viên mới!' : 'Đã mở lại cổng gia nhập nhóm!',
      };
    },

    // VĐV gia nhập nhóm (Tự động đưa vào trạng thái PENDING chờ Đội trưởng duyệt)
    async joinGroup(groupId: string, memberData: Omit<GroupMember, 'id' | 'groupId' | 'status' | 'joinedAt'>): Promise<ApiResponse<GroupMember>> {
      await delay(300);
      const storedGroups = getStoredData<RunningGroup[]>('vm_running_groups', MOCK_RUNNING_GROUPS);
      const targetGroup = storedGroups.find((g) => g.id === groupId);

      if (!targetGroup) {
        return {
          data: null as any,
          success: false,
          status: 404,
          message: 'Không tìm thấy nhóm yêu cầu',
        };
      }

      if (targetGroup.isLocked) {
        return {
          data: null as any,
          success: false,
          status: 403,
          message: 'Nhóm này đã bị Đội trưởng khóa sổ (chốt số lượng), không nhận thêm thành viên!',
        };
      }

      const storedMembers = getStoredData<GroupMember[]>('vm_group_members', MOCK_GROUP_MEMBERS);
      const newMember: GroupMember = {
        id: `mem_${Date.now()}`,
        groupId,
        ...memberData,
        status: 'pending', // Mặc định vào trạng thái chờ duyệt
        joinedAt: 'Vừa xong',
      };

      const updatedMembers = [newMember, ...storedMembers];
      setStoredData('vm_group_members', updatedMembers);

      // Cập nhật pending count
      const updatedGroups = storedGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              memberCount: (g.memberCount || 0) + 1,
              pendingCount: (g.pendingCount || 0) + 1,
            }
          : g
      );
      setStoredData('vm_running_groups', updatedGroups);

      return {
        data: newMember,
        success: true,
        status: 201,
        message: 'Đã gửi yêu cầu gia nhập nhóm thành công! Đội trưởng sẽ kiểm tra và duyệt bạn vào danh sách thanh toán tập trung.',
      };
    },

    // Bảng chính sách chiết khấu nhóm chính thức từ ảnh
    async getDiscountTiers(): Promise<ApiResponse<GroupDiscountTier[]>> {
      await delay(100);
      return {
        data: [...GROUP_DISCOUNT_TIERS],
        success: true,
        status: 200,
      };
    },
  },

  /**
   * 15. DOANH NGHIỆP ĐỐI TÁC B2B & GIFT CODE (CORPORATE CONTRACTS)
   * Laravel:
   * Route::post('/api/v1/corporate/validate-code', [CorporateController::class, 'validateGiftCode']);
   * Route::get('/api/v1/corporate/contracts', [CorporateController::class, 'index']);
   */
  corporate: {
    async validateGiftCode(code: string): Promise<ApiResponse<CorporateGiftCode | null>> {
      await delay(300);
      const normalized = code.trim().toUpperCase();
      const giftCode = MOCK_CORPORATE_GIFT_CODES.find(
        (c) =>
          c.code.toUpperCase() === normalized ||
          (c.staffCode && c.staffCode.toUpperCase() === normalized) ||
          (c.personalGiftCode && c.personalGiftCode.toUpperCase() === normalized)
      );

      if (!giftCode) {
        return {
          data: null,
          success: false,
          status: 404,
          message: `Mã "${code}" không tồn tại trong danh sách nhân sự được cấp suất hoặc mã gift code cá nhân của doanh nghiệp. Vui lòng kiểm tra lại Mã nhân viên (Staff ID) hoặc Mã Gift Code do công ty cấp.`,
        };
      }

      // Anti-cheat Check 1: Mã đã được sử dụng trước đó
      if (giftCode.isUsed) {
        return {
          data: null,
          success: false,
          status: 400,
          message: `Mã ${giftCode.staffCode || normalized} ĐÃ ĐƯỢC SỬ DỤNG bởi VĐV ${giftCode.usedBy || 'nhân sự khác'} (${giftCode.usedAt || 'trước đó'}). Để chống gian lận suất chạy, mỗi nhân viên chỉ được sử dụng 1 lần duy nhất!`,
        };
      }

      // Anti-cheat Check 2: Quá hạn mức hợp đồng
      if (giftCode.usedSlots >= giftCode.totalSlots) {
        return {
          data: null,
          success: false,
          status: 400,
          message: `Hạn mức tài trợ của ${giftCode.companyName} đã hết (${giftCode.totalSlots}/${giftCode.totalSlots} slot).`,
        };
      }

      return {
        data: giftCode,
        success: true,
        status: 200,
        message: `Xác thực thành công nhân sự: ${giftCode.employeeName || 'CBNV'} (${giftCode.companyName}) - Quyền lợi: ${giftCode.discountPercent === 100 ? 'Tài trợ 100%' : `Giảm ${giftCode.discountPercent}%`}`,
      };
    },

    async getAllContracts(): Promise<ApiResponse<CorporateGiftCode[]>> {
      await delay(200);
      return {
        data: [...MOCK_CORPORATE_GIFT_CODES],
        success: true,
        status: 200,
      };
    },
  },

  /**
   * 15. XÁC THỰC NHÂN SỰ FPT & OTP EMAIL CÔNG VỤ (FPT ANTI-CHEAT VERIFICATION)
   * Laravel:
   * Route::post('/api/v1/fpt/send-otp', [FptVerificationController::class, 'sendOtp']);
   * Route::post('/api/v1/fpt/verify-otp', [FptVerificationController::class, 'verifyOtp']);
   */
  fpt: {
    async sendOtp(payload: {
      fullName: string;
      email: string;
      phone: string;
      unit: string;
      staffCode: string;
    }): Promise<ApiResponse<{ otp: string; expiresAt: string }>> {
      await delay(400);
      const emailLower = payload.email.toLowerCase().trim();
      const validDomains = [
        '@fpt.com',
        '@fpt.com.vn',
        '@fsoft.com.vn',
        '@vnexpress.net',
        '@ftel.vn',
        '@fe.edu.vn',
        '@fis.com.vn',
        '@frt.vn',
      ];
      const hasValidDomain = validDomains.some((d) => emailLower.endsWith(d));

      if (!hasValidDomain) {
        return {
          data: null as any,
          success: false,
          status: 400,
          message: 'Email không thuộc hệ thống công vụ FPT (@fpt.com, @fsoft.com.vn, @vnexpress.net, @ftel.vn, @fe.edu.vn...)',
        };
      }

      // Generate realistic 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

      // Store in memory / storage for verification
      const verificationRecord = {
        ...payload,
        otp,
        expiresAt,
        isVerified: false,
      };
      setStoredData(`fpt_otp_${emailLower}`, verificationRecord);

      return {
        data: { otp, expiresAt },
        success: true,
        status: 200,
        message: `Đã gửi mã xác thực OTP về hộp thư công vụ ${payload.email}`,
      };
    },

    async verifyOtp(email: string, inputOtp: string): Promise<ApiResponse<FptStaffVerification>> {
      await delay(300);
      const emailLower = email.toLowerCase().trim();
      const stored = getStoredData<any>(`fpt_otp_${emailLower}`, null);

      if (!stored) {
        return {
          data: null as any,
          success: false,
          status: 404,
          message: 'Không tìm thấy yêu cầu xác thực. Vui lòng bấm gửi lại OTP.',
        };
      }

      if (stored.otp !== inputOtp.trim()) {
        return {
          data: null as any,
          success: false,
          status: 400,
          message: 'Mã xác thực OTP không chính xác. Vui lòng kiểm tra lại hộp thư.',
        };
      }

      const verifiedRecord: FptStaffVerification = {
        fullName: stored.fullName,
        email: stored.email,
        phone: stored.phone,
        unit: stored.unit,
        staffCode: stored.staffCode,
        isVerified: true,
        verificationCode: `FPT-STAFF-${stored.unit}-${stored.staffCode.toUpperCase()}`,
      };

      setStoredData(`fpt_verified_${emailLower}`, verifiedRecord);

      return {
        data: verifiedRecord,
        success: true,
        status: 200,
        message: 'Xác thực nhân viên FPT thành công! Ưu đãi 20% đã được áp dụng.',
      };
    },
  },
};

