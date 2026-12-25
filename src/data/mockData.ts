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
} from '../types';

/**
 * ============================================================================
 * MOCK DATA REPOSITORY (Tĩnh - Static Data)
 * Toàn bộ dữ liệu mẫu cho Frontend React/Vite.
 * Không kết nối trực tiếp đến database/backend.
 * Phục vụ xuất mã nguồn sang VS Code để phát triển backend Laravel / PHP 8.
 * ============================================================================
 */

// 1. Danh sách các giải marathon trong hệ thống VnExpress Marathon
export const EVENT_CITIES: MarathonEventCity[] = [
  // Các giải đã kết thúc (Off khỏi menu chính, hiển thị trong mục Lưu trữ)
  { id: 'hcm', name: 'HỒ CHÍ MINH', date: '01/03/2026', isCompleted: true, status: 'completed' },
  { id: 'hue', name: 'HUẾ', date: '05/04/2026', isCompleted: true, status: 'completed' },
  { id: 'quynhon', name: 'QUY NHƠN', date: '07/06/2026', isCompleted: true, status: 'completed' },
  
  // Các giải đang mở đăng ký & sắp diễn ra (Hiển thị nổi bật trên menu)
  { id: 'danang', name: 'ĐÀ NẴNG', date: '19/07/2026', isCompleted: false, status: 'registering' },
  { id: 'nhatrang', name: 'NHA TRANG', date: '23/08/2026', active: true, isCompleted: false, status: 'registering' },
  { id: 'cantho', name: 'CẦN THƠ', date: '27/09/2026', isCompleted: false, status: 'registering' },
  { id: 'hanoi', name: 'HÀ NỘI', date: '25/10/2026', isCompleted: false, status: 'upcoming' },
  { id: 'haiphong', name: 'HẢI PHÒNG', date: '22/11/2026', isCompleted: false, status: 'upcoming' },
  { id: 'nghean', name: 'NGHỆ AN', date: '13/12/2026', isCompleted: false, status: 'upcoming' },
  { id: 'allstar', name: 'ALLSTAR', date: '20/12/2026', isCompleted: false, status: 'upcoming' },
];

// 2. Nhà tài trợ & Đối tác
export const SPONSORS_DATA = {
  organizer: [
    { name: 'VnExpress', type: 'Đơn vị tổ chức' },
    { name: 'FPT Online', type: 'Đơn vị tổ chức' }
  ],
  gold: [
    { name: 'Vietnam Airlines', type: 'Tài trợ vàng' },
    { name: 'Lazada', type: 'Tài trợ vàng' }
  ],
  bronze: [
    { name: '2BALM', type: 'Tài trợ đồng' },
    { name: 'iRace.vn', type: 'Tài trợ đồng' },
    { name: 'Sendo.vn', type: 'Tài trợ đồng' },
    { name: 'Unicity', type: 'Tài trợ đồng' },
    { name: 'Pacific Airlines', type: 'Tài trợ đồng' },
    { name: 'HABECO', type: 'Tài trợ đồng' },
    { name: 'Vĩnh Hảo', type: 'Tài trợ đồng' },
    { name: 'BẮC Á BANK', type: 'Tài trợ đồng' }
  ],
  others: [
    { name: 'Traveloka', type: 'Đối tác du lịch' },
    { name: 'Tiki', type: 'Đối tác thương mại' }
  ]
};

// 3. Bảng thành tích VĐV mẫu (Leaderboard & Tra cứu kết quả)
export const MOCK_RUNNERS: RunnerRank[] = [
  // Nam 42K
  { rank: 1, name: 'Bùi Minh Đức', bib: '42001', finishTime: '02:32:15', pace: '03:36', gender: 'M', distance: '42K' },
  { rank: 2, name: 'Ngọc Điệp', bib: '42002', finishTime: '02:38:40', pace: '03:45', gender: 'M', distance: '42K' },
  { rank: 3, name: 'Vũ Ngọc Anh', bib: '42003', finishTime: '02:44:12', pace: '03:53', gender: 'M', distance: '42K' },
  { rank: 4, name: 'Nguyễn Hoàng Long', bib: '42089', finishTime: '03:14:22', pace: '04:36', gender: 'M', distance: '42K' },
  { rank: 5, name: 'Lê Hoàng Long', bib: '42195', finishTime: '03:22:10', pace: '04:47', gender: 'M', distance: '42K' },
  { rank: 6, name: 'Nguyễn Minh Khôi', bib: '98888', finishTime: '03:29:45', pace: '04:58', gender: 'M', distance: '42K' },
  { rank: 7, name: 'Đặng Tuấn Kiệt', bib: '42055', finishTime: '03:35:10', pace: '05:06', gender: 'M', distance: '42K' },
  { rank: 8, name: 'Trần Văn Hùng', bib: '42099', finishTime: '03:41:20', pace: '05:14', gender: 'M', distance: '42K' },
  { rank: 9, name: 'Hoàng Quốc Việt', bib: '42120', finishTime: '03:48:05', pace: '05:24', gender: 'M', distance: '42K' },
  { rank: 10, name: 'Phan Bảo Trọng', bib: '42145', finishTime: '03:55:12', pace: '05:34', gender: 'M', distance: '42K' },

  // Nữ 42K
  { rank: 1, name: 'Hoàng Thị Ngọc Hoa', bib: '42101', finishTime: '02:51:20', pace: '04:03', gender: 'F', distance: '42K' },
  { rank: 2, name: 'Lê Thị Tuyết', bib: '42102', finishTime: '02:54:10', pace: '04:07', gender: 'F', distance: '42K' },
  { rank: 3, name: 'Phạm Thị Hồng Lệ', bib: '42103', finishTime: '02:58:30', pace: '04:13', gender: 'F', distance: '42K' },
  { rank: 4, name: 'Nguyễn Thị Hương', bib: '42104', finishTime: '03:15:20', pace: '04:37', gender: 'F', distance: '42K' },
  { rank: 5, name: 'Trần Thị Mỹ Linh', bib: '42105', finishTime: '03:25:40', pace: '04:52', gender: 'F', distance: '42K' },
  { rank: 6, name: 'Đỗ Thị Quyên', bib: '42106', finishTime: '03:38:15', pace: '05:10', gender: 'F', distance: '42K' },
  { rank: 7, name: 'Vũ Thảo Trang', bib: '42107', finishTime: '03:45:00', pace: '05:20', gender: 'F', distance: '42K' },
  { rank: 8, name: 'Bùi Thị Ngân', bib: '42108', finishTime: '03:52:10', pace: '05:30', gender: 'F', distance: '42K' },

  // Nam 21K
  { rank: 1, name: 'Nguyễn Văn Lai', bib: '21001', finishTime: '01:09:40', pace: '03:18', gender: 'M', distance: '21K' },
  { rank: 2, name: 'Đỗ Quốc Luật', bib: '21002', finishTime: '01:11:15', pace: '03:22', gender: 'M', distance: '21K' },
  { rank: 3, name: 'Lê Trung Đức', bib: '21003', finishTime: '01:13:30', pace: '03:29', gender: 'M', distance: '21K' },
  { rank: 4, name: 'Trần Quang Huy', bib: '21022', finishTime: '01:21:40', pace: '03:52', gender: 'M', distance: '21K' },

  // Nữ 21K
  { rank: 1, name: 'Nguyễn Thị Oanh', bib: '21501', finishTime: '01:15:30', pace: '03:34', gender: 'F', distance: '21K' },
  { rank: 2, name: 'Phạm Thị Huệ', bib: '21502', finishTime: '01:18:10', pace: '03:42', gender: 'F', distance: '21K' },
  { rank: 3, name: 'Trần Thu Hà', bib: '21045', finishTime: '01:38:15', pace: '04:39', gender: 'F', distance: '21K' },
  { rank: 4, name: 'Trần Thị Mai', bib: '21804', finishTime: '01:45:20', pace: '04:59', gender: 'F', distance: '21K' },

  // 10K
  { rank: 1, name: 'Lương Đức Phước', bib: '10001', finishTime: '00:32:10', pace: '03:13', gender: 'M', distance: '10K' },
  { rank: 2, name: 'Phạm Minh Tuấn', bib: '10512', finishTime: '00:44:20', pace: '04:26', gender: 'M', distance: '10K' },
  { rank: 3, name: 'Lê Quốc Tuấn', bib: '10112', finishTime: '00:52:10', pace: '05:13', gender: 'M', distance: '10K' },
  
  // 5K
  { rank: 1, name: 'Trần Văn Cường', bib: '50001', finishTime: '00:16:30', pace: '03:18', gender: 'M', distance: '5K' },
  { rank: 2, name: 'Nguyễn Mai Anh', bib: '50022', finishTime: '00:22:45', pace: '04:33', gender: 'F', distance: '5K' },
];

// 4. Bảng giá vé (Pricing Tiers)
export const PRICING_DATA: PricingTier[] = [
  { distance: '1KM', price: '0 (MIỄN PHÍ)', priceNum: 0 },
  { distance: '5KM', price: '480.000', priceNum: 480000 },
  { distance: '10KM', price: '680.000', priceNum: 680000 },
  { distance: '21KM', price: '890.000', priceNum: 890000 },
  { distance: '42KM', price: '990.000', priceNum: 990000, highlight: true },
];

// 5. Tin tức & Thông cáo báo chí
export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Hiểu và duy trì động lực chạy bộ để không bỏ cuộc',
    summary: 'Chạy bộ để bắt đầu nhưng khó duy trì, khi nhiều người bỏ cuộc sớm không phải vì thể lực mà do thiếu động lực và cách tiếp cận đúng.',
    date: '20/09/2026',
    readTime: '3 phút đọc'
  },
  {
    id: 'news-2',
    title: 'Huy chương Giải chạy đêm TP HCM 2026 mang hình tem thư',
    summary: 'Chạy bộ để bắt đầu nhưng khó duy trì, khi nhiều người bỏ cuộc sớm không phải vì thể lực mà do thiếu động lực và cách tiếp cận đúng.',
    date: '18/09/2026',
    readTime: '4 phút đọc'
  },
  {
    id: 'news-3',
    title: '6 lợi ích của bia khi dùng đúng cách với runner',
    summary: 'Uống bia sau khi chạy bộ thường bị xem là thói quen xấu, nhưng nếu dùng đúng mức và đúng thời điểm, đồ uống này có thể mang lại một số lợi ích cho runner.',
    date: '15/09/2026',
    readTime: '5 phút đọc'
  }
];

// 6. Lịch trình sự kiện (Timeline)
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't-1',
    time: '9:00, 10/1/2026 - 17:00, 11/1/2026',
    title: 'THỜI GIAN PHÁT RACEKIT',
    location: 'TP. Nha Trang - Khánh Hòa',
    description: 'Vui lòng mang theo QR Code và CMND/CCCD để nhận BIB.',
    badgeType: 'racekit'
  },
  {
    id: 't-2',
    time: '17:00, 11/1/2026',
    title: 'THỜI GIAN XUẤT PHÁT 42KM',
    location: 'Quảng trường 2/4, TP. Nha Trang',
    description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ, khởi động cùng chuyên gia...',
    badgeType: 'start'
  },
  {
    id: 't-3',
    time: '17:00, 11/1/2026',
    title: 'THỜI GIAN XUẤT PHÁT 21KM',
    location: 'Quảng trường 2/4, TP. Nha Trang',
    description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ, xếp hàng theo cự ly...',
    badgeType: 'start'
  },
  {
    id: 't-4',
    time: '17:00, 11/1/2026',
    title: 'THỜI GIAN XUẤT PHÁT 10KM',
    location: 'Quảng trường 2/4, TP. Nha Trang',
    description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ...',
    badgeType: 'start'
  },
  {
    id: 't-5',
    time: '17:00, 11/1/2026',
    title: 'THỜI GIAN XUẤT PHÁT 5KM',
    location: 'Quảng trường 2/4, TP. Nha Trang',
    description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ...',
    badgeType: 'start'
  },
  {
    id: 't-6',
    time: '17:00, 11/1/2026',
    title: 'ĐÓNG ĐƯỜNG CHẠY',
    location: 'Toàn tuyến đường đua Nha Trang',
    description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ, hoàn tất thời gian cut-off...',
    badgeType: 'close'
  },
  {
    id: 't-7',
    time: '17:00, 11/1/2026',
    title: 'TRAO GIẢI, BẾ MẠC',
    location: 'Sân khấu chính - Quảng trường 2/4',
    description: 'Vinh danh những vận động viên xuất sắc nhất và bốc thăm trúng thưởng.',
    badgeType: 'ceremony'
  }
];

// 7. Thư viện ảnh giải đấu (Photo Gallery)
export const PHOTO_GALLERY_ITEMS = [
  { id: 'p-1', title: 'Khoảnh khắc về đích cự ly 42KM', category: 'Đích đến', tag: 'FINISH LINE', photoCount: 2840, distance: '42KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-FINISH-42K' },
  { id: 'p-2', title: 'Chinh phục Đèo Lương Sơn bình minh', category: 'Đường đua', tag: 'LUONG SON PASS', photoCount: 4210, distance: '42KM', location: 'Đèo Lương Sơn', folderCode: 'ALB-LUONG-SON' },
  { id: 'p-3', title: 'Sải bước qua Cầu Trần Phú lộng gió', category: 'Đường đua', tag: 'TRAN PHU BRIDGE', photoCount: 3120, distance: '21KM', location: 'Cầu Trần Phú', folderCode: 'ALB-TRAN-PHU' },
  { id: 'p-4', title: 'Không khí bùng nổ vạch xuất phát', category: 'Xuất phát', tag: 'START LINE', photoCount: 1650, distance: '42KM', location: 'Vạch xuất phát', folderCode: 'ALB-START-NIGHT' },
  { id: 'p-5', title: 'Bứt phá 10KM ven biển Trần Phú', category: 'Đường đua', tag: 'COASTAL ROAD', photoCount: 1890, distance: '10KM', location: 'Đường Trần Phú', folderCode: 'ALB-10K-COAST' },
  { id: 'p-6', title: 'Cười rạng rỡ nhận Racekit Expo', category: 'Racekit', tag: 'RACEKIT EXPO', photoCount: 920, distance: '21KM', location: 'Gian hàng Expo', folderCode: 'ALB-EXPO-KIT' },
  { id: 'p-7', title: 'Bài tập khởi động tập thể cùng Pacer', category: 'Khởi động', tag: 'WARM UP', photoCount: 780, distance: '42KM', location: 'Quảng trường 2/4', folderCode: 'ALB-WARMUP' },
  { id: 'p-8', title: 'Về đích cự ly 21KM đầy cảm xúc', category: 'Đích đến', tag: 'FINISH LINE', photoCount: 3450, distance: '21KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-FINISH-21K' },
  { id: 'p-9', title: 'Khoảnh khắc gia đình cự ly 5KM', category: 'Đường đua', tag: 'FAMILY 5K', photoCount: 1240, distance: '5KM', location: 'Đường Trần Phú', folderCode: 'ALB-5K-FAMILY' },
  { id: 'p-10', title: 'Bóng dáng runner đổ đèo Lương Sơn', category: 'Đường đua', tag: 'LUONG SON PASS', photoCount: 2680, distance: '42KM', location: 'Đèo Lương Sơn', folderCode: 'ALB-DOWNHILL' },
  { id: 'p-11', title: 'Tiếp nước và cổ vũ nồng nhiệt tại trạm KM15', category: 'Tiếp nước', tag: 'WATER STATION', photoCount: 890, distance: '21KM', location: 'Cầu Trần Phú', folderCode: 'ALB-WATER-KM15' },
  { id: 'p-12', title: 'Cán đích 42KM giương cao cờ Việt Nam', category: 'Đích đến', tag: 'FINISH LINE', photoCount: 1530, distance: '42KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-FLAG-FINISH' },
  { id: 'p-13', title: 'Các bé hào hứng nhận Bib Kun Marathon', category: 'Racekit', tag: 'KUN MARATHON', photoCount: 650, distance: '5KM', location: 'Gian hàng Expo', folderCode: 'ALB-KUN-KIDS' },
  { id: 'p-14', title: 'Pacer 3:30 dẫn dắt đoàn VĐV marathon', category: 'Đường đua', tag: 'PACER 3:30', photoCount: 1120, distance: '42KM', location: 'Cầu Trần Phú', folderCode: 'ALB-PACER-TEAM' },
  { id: 'p-15', title: 'Nụ cười sau khi vượt qua thử thách 21KM', category: 'Đích đến', tag: 'FINISH MEDAL', photoCount: 2190, distance: '21KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-MEDAL-21K' },
  { id: 'p-16', title: 'Xuất phát rực sáng trong đêm cự ly 42KM', category: 'Xuất phát', tag: 'MIDNIGHT START', photoCount: 1470, distance: '42KM', location: 'Vạch xuất phát', folderCode: 'ALB-MIDNIGHT' }
];

// 8. Cấu hình Expo & Racekit Check-in
export const EXPO_RACEKIT_CONFIG = {
  startDate: '2026-08-22T08:30:00',
  endDate: '2026-08-23T18:00:00',
  datesLabel: '22 - 23/08/2026',
  timeDay1: '08:30 - 18:30 (Thứ Sáu 22/08)',
  timeDay2: '08:30 - 18:00 (Thứ Bảy 23/08)',
  location: 'Quảng trường 2/4, Đường Trần Phú, TP. Nha Trang',
};

// 9. Lộ trình bán vé (Roadmap)
export const TICKET_ROADMAP_MILESTONES = [
  {
    phase: 'EARLY BIRD',
    timeRange: '15/01 - 15/03/2026',
    status: 'active',
    badge: 'ĐANG MỞ BÁN',
    desc: 'Giá vé ưu đãi tốt nhất mùa giải, tiết kiệm đến 30% so với giá Regular.',
    highlight: true,
  },
  {
    phase: 'REGULAR',
    timeRange: '16/03 - 30/06/2026',
    status: 'upcoming',
    badge: 'SẮP MỞ',
    desc: 'Giai đoạn bán vé tiêu chuẩn, áp dụng các chính sách chiết khấu nhóm.',
    highlight: false,
  },
  {
    phase: 'LATE',
    timeRange: '01/07 - 20/07/2026',
    status: 'upcoming',
    badge: 'ĐỢT CHÓT',
    desc: 'Số lượng vé giới hạn theo từng cự ly trước khi chính thức đóng cổng.',
    highlight: false,
  },
  {
    phase: 'HẠN ĐỔI BIB',
    timeRange: 'Hạn chót: 25/07/2026',
    status: 'upcoming',
    badge: 'CHỐT DANH SÁCH',
    desc: 'Hạn cuối thay đổi cự ly, thông tin cá nhân và chuyển nhượng quyền tham gia.',
    highlight: false,
  },
  {
    phase: 'EXPO & NGÀY CHẠY',
    timeRange: '22 - 24/08/2026',
    status: 'upcoming',
    badge: 'SỰ KIỆN',
    desc: 'Ngày hội Expo nhận Racekit (22-23/08) và Ngày thi đấu chính thức (24/08).',
    highlight: false,
  },
];

// 10. Quyền lợi vận động viên (Kit Benefits)
export const RUNNER_KIT_BENEFITS = [
  {
    title: 'Áo thi đấu chính thức',
    desc: 'Áo Singlet thể thao chuyên dụng (cự ly 21K/42K) hoặc T-shirt cao cấp (5K/10K) thoáng khí thấm hút mồ hôi.',
    tag: 'RACE T-SHIRT',
  },
  {
    title: 'Huy chương Finisher',
    desc: 'Huy chương kim loại nguyên khối mạ vàng dập nổi biểu tượng danh giá dành tặng tất cả VĐV về đích hợp lệ.',
    tag: 'FINISHER MEDAL',
  },
  {
    title: 'Áo Finisher 21K & 42K',
    desc: 'Vinh danh riêng cho các chân chạy hoàn thành cự ly Half Marathon và Full Marathon trong khung giờ quy định.',
    tag: 'FINISHER SHIRT',
  },
  {
    title: 'Chip-time & Bảo hiểm',
    desc: 'Gắn chip điện tử chuẩn quốc tế AIMS đo thành tích chính xác đến 1/1000s, kèm gói bảo hiểm tai nạn thể thao.',
    tag: 'CHIP & INSURANCE',
  },
  {
    title: 'Dinh dưỡng & Tiếp tế',
    desc: 'Trạm nước lọc, nước điện giải, chuối, dưa hấu, xịt lạnh và gel năng lượng bố trí dày đặc trên toàn cung đường.',
    tag: 'NUTRITION & WATER',
  },
  {
    title: 'Bộ quà tặng Nhà tài trợ',
    desc: 'Túi rút tiện ích, mũ chạy bộ, thanh dinh dưỡng và voucher ưu đãi từ các thương hiệu đồng hành hàng đầu.',
    tag: 'SPONSOR GIFTS',
  },
];

// 11. Chính sách quy định giải
export const REGISTRATION_POLICIES = [
  {
    title: 'Chiết khấu nhóm chạy (Running Club)',
    desc: 'Giảm 10% (từ 10 VĐV), 15% (từ 30 VĐV), 20% (từ 50 VĐV) và 25% (từ 100 VĐV trở lên).',
    badge: 'TIẾT KIỆM ĐẾN 25%',
  },
  {
    title: 'Đổi cự ly & Chuyển nhượng',
    desc: 'Hỗ trợ thay đổi cự ly thi đấu (bù chênh lệch giá vé) và chuyển nhượng vé trước ngày 25/07/2026 qua cổng trực tuyến.',
    badge: 'LINH HOẠT',
  },
  {
    title: 'Hóa đơn tài chính cho Doanh nghiệp',
    desc: 'Hỗ trợ xuất hóa đơn VAT điện tử đầy đủ theo pháp nhân công ty cho các đoàn đăng ký doanh nghiệp.',
    badge: 'HÓA ĐƠN VAT',
  },
  {
    title: 'Cam kết chất lượng chuẩn quốc tế',
    desc: 'Đường chạy được đo đạc và cấp chứng nhận bởi Hiệp hội Marathon Quốc tế (AIMS) và Liên đoàn Điền kinh Việt Nam.',
    badge: 'AIMS CERTIFIED',
  },
];

// 12. Danh sách tài khoản người dùng mẫu
export const MOCK_USER_PROFILES: UserProfile[] = [
  {
    id: 'user_runner_1',
    name: 'Nguyễn Hoàng Long',
    email: 'long.nguyen@runner.vn',
    phone: '0987.654.321',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    bibNumber: '42089',
    distance: '42KM',
    club: 'VnExpress Running Club (VRC)',
    idCard: '079092001234',
    tier: 'Gold',
    completedRaces: 8,
    qrCode: 'VMNT-2026-BIB-42089-HL',
  },
  {
    id: 'user_runner_2',
    name: 'Trần Thu Hà',
    email: 'ha.tran@runner.vn',
    phone: '0912.345.678',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    bibNumber: '21045',
    distance: '21KM',
    club: 'Nha Trang Coastal Runners',
    idCard: '056195004321',
    tier: 'Silver',
    completedRaces: 4,
    qrCode: 'VMNT-2026-BIB-21045-TH',
  },
  {
    id: 'user_runner_3',
    name: 'Lê Quốc Tuấn',
    email: 'tuan.le@fpt.com',
    phone: '0903.889.911',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    bibNumber: '10112',
    distance: '10KM',
    club: 'FPT Software Runners',
    idCard: '001198009876',
    tier: 'Silver',
    completedRaces: 2,
    qrCode: 'VMNT-2026-BIB-10112-QT',
  },
  {
    id: 'user_admin',
    name: 'Ban Tổ Chức VnExpress Marathon',
    email: 'vmarathon@vnexpress.net',
    phone: '0966.559.155',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&h=120&q=80',
    tier: 'VIP',
    club: 'Ban Điều Hành VnExpress Marathon',
    completedRaces: 32,
    qrCode: 'VM-OFFICIAL-ORGANIZER',
  },
];

// 13. Phụ kiện & Dịch vụ kèm theo (Addons & Merchandise)
export const MERCHANDISE_ADDONS: AddonItem[] = [
  {
    id: 'addon_medal_engrave',
    title: 'Khắc tên & Thành tích lên Huy chương',
    description: 'Laser kim loại sắc nét tên VĐV và số giờ hoàn thành (Sub) tại khu vực đích.',
    price: 90000,
    category: 'service',
    iconName: 'Award',
  },
  {
    id: 'addon_ai_photo',
    title: 'Gói trọn bộ ảnh AI 4K sắc nét nhận diện khuôn mặt',
    description: 'Tự động tổng hợp 50-100 tấm ảnh gốc 4K không watermark trên toàn đường chạy.',
    price: 150000,
    category: 'service',
    iconName: 'Camera',
  },
  {
    id: 'addon_finisher_singlet',
    title: 'Áo Finisher Singlet kỷ niệm VM 2026',
    description: 'Chất vải microfiber siêu nhẹ kháng khuẩn, in chìm biểu tượng cầu Trần Phú Nha Trang.',
    price: 290000,
    category: 'merch',
    iconName: 'Shirt',
  },
  {
    id: 'addon_running_belt',
    title: 'Đai chạy bộ đa năng chống sốc & đựng nước',
    description: 'Bản co giãn thể thao 360 độ, đựng điện thoại 6.8 inch, 4 gói gel và 2 bình nước dẻo.',
    price: 190000,
    category: 'merch',
    iconName: 'Package',
  },
  {
    id: 'addon_sports_insurance',
    title: 'Gói bảo hiểm tai nạn thể thao nâng cao (PVI)',
    description: 'Mở rộng quyền lợi y tế cứu thương và điều trị chấn thương cơ xương khớp đến 150.000.000 đ.',
    price: 120000,
    category: 'service',
    iconName: 'ShieldCheck',
  },
  {
    id: 'addon_cap',
    title: 'Mũ lưỡi trai thể thao siêu nhẹ chống tia UV',
    description: 'Chất liệu thoáng khí UPF50+, gấp gọn bỏ túi, logo VM phản quang ban đêm.',
    price: 160000,
    category: 'merch',
    iconName: 'Sparkles',
  },
];

// 14. Dữ liệu tra cứu Check-in Racekit mẫu
export interface CheckinRecord {
  name: string;
  bib: string;
  idCard: string;
  distance: string;
  gender: string;
  birthYear: number;
  corral: string;
  startTime: string;
  tshirtSize: string;
  expoDesk: string;
  emergencyContact: string;
  waiverSigned: boolean;
  status: 'confirmed' | 'checked_in';
}

export const MOCK_CHECKIN_DATA: CheckinRecord[] = [
  {
    name: 'NGUYỄN HOÀNG LONG',
    bib: '42089',
    idCard: '079092001234',
    distance: '42.195KM (Full Marathon)',
    gender: 'Nam',
    birthYear: 1991,
    corral: 'Corral A (Sub 3:30)',
    startTime: '03:00:00 Sáng',
    tshirtSize: 'Nam - Size L',
    expoDesk: 'Bàn 04 // Khu vực 42K',
    emergencyContact: '0912.345.678 (Vợ)',
    waiverSigned: true,
    status: 'confirmed',
  },
  {
    name: 'LÊ HOÀNG LONG',
    bib: '42195',
    idCard: '079091004567',
    distance: '42.195KM (Full Marathon)',
    gender: 'Nam',
    birthYear: 1991,
    corral: 'Corral A (Sub 3:30)',
    startTime: '03:00:00 Sáng',
    tshirtSize: 'Nam - Size L',
    expoDesk: 'Bàn 04 // Khu vực 42K',
    emergencyContact: '0912.345.678 (Vợ)',
    waiverSigned: true,
    status: 'confirmed',
  },
  {
    name: 'TRẦN THU HÀ',
    bib: '21045',
    idCard: '056195004321',
    distance: '21.097KM (Half Marathon)',
    gender: 'Nữ',
    birthYear: 1994,
    corral: 'Corral B (Sub 2:00)',
    startTime: '04:00:00 Sáng',
    tshirtSize: 'Nữ - Size M',
    expoDesk: 'Bàn 09 // Khu vực 21K',
    emergencyContact: '0903.112.233 (Chồng)',
    waiverSigned: true,
    status: 'confirmed',
  },
  {
    name: 'TRẦN THỊ MAI',
    bib: '21804',
    idCard: '056195009988',
    distance: '21.097KM (Half Marathon)',
    gender: 'Nữ',
    birthYear: 1995,
    corral: 'Corral B (Sub 2:00)',
    startTime: '04:00:00 Sáng',
    tshirtSize: 'Nữ - Size M',
    expoDesk: 'Bàn 12 // Khu vực 21K',
    emergencyContact: '0988.765.432 (Mẹ)',
    waiverSigned: true,
    status: 'confirmed',
  },
  {
    name: 'PHẠM MINH TUẤN',
    bib: '10512',
    idCard: '001088001122',
    distance: '10KM',
    gender: 'Nam',
    birthYear: 1988,
    corral: 'Corral C',
    startTime: '05:00:00 Sáng',
    tshirtSize: 'Nam - Size XL',
    expoDesk: 'Bàn 18 // Khu vực 10K',
    emergencyContact: '0977.123.456 (Anh trai)',
    waiverSigned: true,
    status: 'confirmed',
  },
];

// 15. Dữ liệu BIB đã đăng ký ban đầu (Đã thanh toán)
export const INITIAL_REGISTERED_BIBS: RegisteredBibItem[] = [
  {
    id: 'reg_bib_42089',
    bibNumber: '42089',
    runnerName: 'Nguyễn Hoàng Long',
    distance: '42KM',
    raceName: 'VnExpress Marathon Nha Trang 2026',
    raceDate: '23/08/2026',
    shirtSize: 'L (Singlet)',
    registrationDate: '15/08/2026',
    qrCode: 'VMNT-2026-BIB-42089-HL',
    pricePaid: 990000,
    status: 'confirmed',
  },
];

// 16. Dữ liệu BIB đang giữ chỗ (Chưa thanh toán)
export const INITIAL_UNPAID_BIBS: UnpaidBibItem[] = [
  {
    id: 'unpaid_bib_21km',
    runnerName: 'NGUYỄN HOÀNG LONG',
    distance: '21KM',
    category: 'individual',
    gender: 'M',
    shirtType: 'singlet',
    shirtSize: 'L',
    finisherShirtSize: 'L',
    bibName: 'HOANG LONG',
    price: 890000,
    totalAmount: 890000,
    merchItems: [],
    registrationTime: '23/09/2026 14:15',
    expiresAt: '28:45',
    selected: true,
  },
];

// 17. Giỏ hàng mặc định (Các phụ kiện mua kèm đều gắn vào từng gói BIB)
export const INITIAL_CART_ITEMS: CartItem[] = [];

// 18. Danh sách Câu Lạc Bộ & Nhóm Chạy Đăng Ký Giải (Running Groups)
// Tất cả các nhóm đều được bảo vệ bằng mã PIN (Passcode) để chống chọn bừa
// 18. Chính sách chiết khấu nhóm chính thức (Official Group Discount Tiers)
// Theo quy định của Ban Tổ Chức: Chiết khấu áp dụng trên MỖI GIAO DỊCH THANH TOÁN (không cộng dồn)
export const GROUP_DISCOUNT_TIERS: GroupDiscountTier[] = [
  { minMembers: 20, maxMembers: 50, discountPercent: 5, label: 'Từ 20 Đến 50 thành viên (-5%)' },
  { minMembers: 51, maxMembers: 100, discountPercent: 10, label: 'Từ 51 Đến 100 thành viên (-10%)' },
  { minMembers: 101, maxMembers: 500, discountPercent: 15, label: 'Từ 101 Đến 500 thành viên (-15%)' },
  { minMembers: 501, maxMembers: 1000, discountPercent: 20, label: 'Từ 501 Đến 1000 thành viên (-20%)' },
  { minMembers: 1001, maxMembers: 10000, discountPercent: 25, label: 'Từ 1001 Đến 10000 thành viên (-25%)' },
];

export const calculateGroupDiscount = (approvedCount: number): number => {
  if (approvedCount < 20) return 0;
  if (approvedCount <= 50) return 5;
  if (approvedCount <= 100) return 10;
  if (approvedCount <= 500) return 15;
  if (approvedCount <= 1000) return 20;
  return 25;
};

// 19. Danh sách Câu Lạc Bộ & Nhóm Chạy Đăng Ký Giải (Running Groups)
export const MOCK_RUNNING_GROUPS: RunningGroup[] = [
  {
    id: 'grp_vrc_2026',
    name: 'VnExpress Running Club (VRC)',
    code: 'VM-VRC-2026',
    leaderName: 'Nguyễn Hoàng Long',
    leaderPhone: '0912.345.678',
    leaderEmail: 'long.nh@runner.vn',
    memberCount: 58,
    approvedCount: 52,
    pendingCount: 6,
    targetCount: 60,
    discountPercent: 10, // 52 thành viên đã duyệt -> Mức 51-100 = 10%
    isPrivate: true,
    isLocked: false,
    paymentMode: 'leader_bulk',
    passcode: '1234',
    cityId: 'nhatrang',
    description: 'CLB chính thức của cộng đồng người yêu chạy bộ VnExpress toàn quốc. Mã PIN cấp bởi Đội trưởng.',
  },
  {
    id: 'grp_ntcr_coastal',
    name: 'Nha Trang Coastal Runners (NTCR)',
    code: 'VM-NTCR-88',
    leaderName: 'Trần Thu Hà',
    leaderPhone: '0903.112.233',
    leaderEmail: 'ha.tran@ntcr.vn',
    memberCount: 42,
    approvedCount: 38,
    pendingCount: 4,
    targetCount: 50,
    discountPercent: 5, // 38 thành viên -> Mức 20-50 = 5%
    isPrivate: true,
    isLocked: false,
    paymentMode: 'leader_bulk',
    passcode: '8888',
    cityId: 'nhatrang',
    description: 'CLB chủ nhà Nha Trang - Khám phá cung đường đèo Lương Sơn bình minh. Liên hệ Thu Hà lấy PIN.',
  },
  {
    id: 'grp_fpt_software',
    name: 'FPT Software Runners Club',
    code: 'FPT-RUN-2026',
    leaderName: 'Lê Quốc Tuấn',
    leaderPhone: '0903.889.911',
    leaderEmail: 'tuan.le@fpt.com',
    memberCount: 65,
    approvedCount: 65,
    pendingCount: 0,
    targetCount: 100,
    discountPercent: 20, // Tập đoàn FPT hưởng ưu đãi 20%
    isPrivate: true,
    isLocked: false,
    paymentMode: 'leader_bulk',
    passcode: '2026',
    cityId: 'nhatrang',
    description: 'Đoàn cán bộ nhân viên FPT Software tham gia giải marathon (Mã PIN Workplace nội bộ).',
  },
  {
    id: 'grp_hrc_passion',
    name: 'Hanoi Running Club (HRC)',
    code: 'HRC-PASSION',
    leaderName: 'Bùi Minh Đức',
    leaderPhone: '0988.765.432',
    memberCount: 36,
    approvedCount: 30,
    pendingCount: 6,
    targetCount: 50,
    discountPercent: 5,
    isPrivate: true,
    isLocked: false,
    paymentMode: 'leader_bulk',
    passcode: '1111',
    cityId: 'hanoi',
    description: 'Cộng đồng runner Thủ đô yêu thích thử thách đường dài và bứt phá cự ly 42KM.',
  },
  {
    id: 'grp_saigon_iron',
    name: 'Saigon Iron Runners (SIR)',
    code: 'SIR-CHALLENGE',
    leaderName: 'Vũ Ngọc Anh',
    leaderPhone: '0933.221.100',
    memberCount: 28,
    approvedCount: 25,
    pendingCount: 3,
    targetCount: 30,
    discountPercent: 5,
    isPrivate: true,
    isLocked: false,
    paymentMode: 'leader_bulk',
    passcode: '3333',
    cityId: 'hcm',
    description: 'Đội chạy bộ phong trào Sài Gòn, chuyên tập luyện sub 3:30 và sub 4:00.',
  },
  {
    id: 'grp_danang_ocean',
    name: 'Da Nang Ocean Runners',
    code: 'DOR-MARATHON',
    leaderName: 'Phạm Minh Tuấn',
    leaderPhone: '0977.123.456',
    memberCount: 19,
    approvedCount: 15,
    pendingCount: 4,
    targetCount: 30,
    discountPercent: 0, // Dưới 20 thành viên chưa đạt chiết khấu
    isPrivate: true,
    isLocked: false,
    paymentMode: 'leader_bulk',
    passcode: '5555',
    cityId: 'danang',
    description: 'CLB chạy bộ bãi biển Mỹ Khê - Đà Nẵng, giao lưu cùng runner toàn quốc.',
  },
  {
    id: 'grp_tcb_runners',
    name: 'Techcombank Elite Runners',
    code: 'TCB-ELITE-2026',
    leaderName: 'Đặng Tuấn Kiệt',
    leaderPhone: '0966.559.888',
    memberCount: 105,
    approvedCount: 102,
    pendingCount: 3,
    targetCount: 120,
    discountPercent: 15, // Trên 100 thành viên -> Mức 15%
    isPrivate: true,
    isLocked: true, // Đã chốt danh sách
    paymentMode: 'leader_bulk',
    passcode: '9999',
    cityId: 'nhatrang',
    description: 'Đoàn vận động viên khối Ngân hàng Techcombank (Đã khóa cổng đăng ký).',
  },
];

// 20. Danh sách thành viên trong từng nhóm (Group Roster / Members)
// Có phân định trạng thái 'approved' (Đội trưởng đã xác nhận) và 'pending' (Chờ duyệt)
export const MOCK_GROUP_MEMBERS: GroupMember[] = [
  // Thành viên của VRC (VnExpress Running Club)
  { id: 'mem_1', groupId: 'grp_vrc_2026', runnerName: 'NGUYỄN HOÀNG LONG', phone: '0912.345.678', email: 'long.nh@runner.vn', idCard: '079091008899', distance: '42KM', shirtSize: 'L', bibName: 'HOANG LONG', status: 'approved', joinedAt: '12/01/2026' },
  { id: 'mem_2', groupId: 'grp_vrc_2026', runnerName: 'TRẦN THU HÀ', phone: '0903.112.233', email: 'ha.tran@runner.vn', idCard: '079092001122', distance: '21KM', shirtSize: 'M', bibName: 'THU HA', status: 'approved', joinedAt: '12/01/2026' },
  { id: 'mem_3', groupId: 'grp_vrc_2026', runnerName: 'LÊ QUỐC TUẤN', phone: '0903.889.911', email: 'tuan.le@runner.vn', idCard: '079088003344', distance: '42KM', shirtSize: 'XL', bibName: 'TUAN LE', status: 'approved', joinedAt: '13/01/2026' },
  { id: 'mem_4', groupId: 'grp_vrc_2026', runnerName: 'VŨ NGỌC ANH', phone: '0933.221.100', email: 'anh.vu@runner.vn', idCard: '079095005566', distance: '21KM', shirtSize: 'S', bibName: 'NGOC ANH', status: 'approved', joinedAt: '13/01/2026' },
  { id: 'mem_5', groupId: 'grp_vrc_2026', runnerName: 'BÙI MINH ĐỨC', phone: '0988.765.432', email: 'duc.bm@runner.vn', idCard: '001091007788', distance: '10KM', shirtSize: 'L', bibName: 'MINH DUC', status: 'approved', joinedAt: '14/01/2026' },
  { id: 'mem_6', groupId: 'grp_vrc_2026', runnerName: 'HOÀNG VĂN THÁI', phone: '0915.667.889', email: 'thai.hoang@runner.vn', idCard: '079093009900', distance: '42KM', shirtSize: 'M', bibName: 'VAN THAI', status: 'approved', joinedAt: '15/01/2026' },
  { id: 'mem_7', groupId: 'grp_vrc_2026', runnerName: 'PHẠM MINH TUẤN', phone: '0977.123.456', email: 'tuan.pm@runner.vn', idCard: '048092004455', distance: '21KM', shirtSize: 'L', bibName: 'MINH TUAN', status: 'approved', joinedAt: '15/01/2026' },
  { id: 'mem_8', groupId: 'grp_vrc_2026', runnerName: 'ĐỖ THỊ MAI', phone: '0909.554.321', email: 'mai.dothi@runner.vn', idCard: '079194002233', distance: '10KM', shirtSize: 'S', bibName: 'MAI DO', status: 'approved', joinedAt: '16/01/2026' },
  // Các thành viên ĐANG CHỜ DUYỆT (PENDING) - Có người quen và có cả người lạ để Đội trưởng rà soát
  { id: 'mem_p1', groupId: 'grp_vrc_2026', runnerName: 'NGUYỄN VĂN AN (BẠN ĐỘI TRƯỞNG)', phone: '0982.111.222', email: 'an.nguyen@gmail.com', idCard: '001096001234', distance: '21KM', shirtSize: 'L', bibName: 'VAN AN', status: 'pending', joinedAt: 'Hôm nay 09:30' },
  { id: 'mem_p2', groupId: 'grp_vrc_2026', runnerName: 'LÊ THỊ BÍCH (CLB NỘI BỘ)', phone: '0918.333.444', email: 'bich.le@vrc.vn', idCard: '079198005678', distance: '10KM', shirtSize: 'M', bibName: 'BICH LE', status: 'pending', joinedAt: 'Hôm nay 10:15' },
  { id: 'mem_p3', groupId: 'grp_vrc_2026', runnerName: 'NGƯỜI LẠ #1 (KHÔNG CÓ TRONG CLB)', phone: '0905.999.888', email: 'nguoila999@yahoo.com', idCard: '034099008877', distance: '42KM', shirtSize: 'XXL', bibName: 'UNKNOWN', status: 'pending', joinedAt: 'Hôm nay 11:00' },
  { id: 'mem_p4', groupId: 'grp_vrc_2026', runnerName: 'TRẦN VĂN HÙNG', phone: '0938.444.555', email: 'hung.tran@gmail.com', idCard: '079090003322', distance: '5KM', shirtSize: 'L', bibName: 'HUNG TRAN', status: 'pending', joinedAt: 'Hôm nay 14:20' },
  
  // Thành viên của NTCR (Nha Trang Coastal Runners)
  { id: 'mem_nt1', groupId: 'grp_ntcr_coastal', runnerName: 'TRẦN THU HÀ', phone: '0903.112.233', email: 'ha.tran@ntcr.vn', idCard: '079092001122', distance: '21KM', shirtSize: 'M', bibName: 'THU HA', status: 'approved', joinedAt: '10/01/2026' },
  { id: 'mem_nt2', groupId: 'grp_ntcr_coastal', runnerName: 'ĐẶNG TUẤN KIỆT', phone: '0966.559.888', email: 'kiet.dang@ntcr.vn', idCard: '056093006677', distance: '42KM', shirtSize: 'L', bibName: 'TUAN KIET', status: 'approved', joinedAt: '11/01/2026' },
  { id: 'mem_nt3', groupId: 'grp_ntcr_coastal', runnerName: 'NGUYỄN BÍCH NGỌC', phone: '0908.776.655', email: 'ngoc.bich@ntcr.vn', idCard: '056195008899', distance: '10KM', shirtSize: 'S', bibName: 'BICH NGOC', status: 'approved', joinedAt: '12/01/2026' },
  { id: 'mem_nt_p1', groupId: 'grp_ntcr_coastal', runnerName: 'NGƯỜI LẠ NHẬP MÃ PIN', phone: '0944.333.222', email: 'unknown.runner@mail.com', idCard: '022091009988', distance: '42KM', shirtSize: 'XL', bibName: 'NO NAME', status: 'pending', joinedAt: 'Hôm nay 15:00' },
];

// 21. Danh sách Mã Gift Code Doanh nghiệp B2B (Corporate B2B Contracts)
// Dành cho các doanh nghiệp ký hợp đồng mua gói slot trước và thanh toán theo hợp đồng
export const MOCK_CORPORATE_GIFT_CODES: CorporateGiftCode[] = [
  // 1. VIETCOMBANK (Tài trợ 100% theo Hợp đồng #HD-B2B-VCB-2026/VM)
  {
    code: 'VCB-10829',
    staffCode: 'VCB-10829',
    personalGiftCode: 'GIFT-VCB-8819A',
    employeeName: 'NGUYỄN VĂN TUẤN',
    department: 'Ban Công nghệ Thông tin (Hội sở VCB)',
    workEmail: 'tuan.nv@vietcombank.com.vn',
    phone: '0912.333.888',
    idCard: '001092004567',
    companyName: 'Ngân hàng TMCP Ngoại Thương Việt Nam (Vietcombank)',
    discountPercent: 100, // Tài trợ 100%
    totalSlots: 1000,
    usedSlots: 342,
    contractNumber: 'HD-B2B-VCB-2026/VM',
    contractCode: 'HD-B2B-VCB-2026/VM',
    isUnlimitedOrSponsored: true,
    sponsorNote: 'Vietcombank tài trợ 100% tiền vé cho CBNV (Quyết toán theo HĐ kinh tế)',
    expiryDate: '15/08/2026',
    isUsed: false,
    notes: 'Suất tài trợ chính thức cấp riêng cho nhân viên NGUYỄN VĂN TUẤN.',
  },
  {
    code: 'GIFT-VCB-8819A',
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
    notes: 'Mã Gift Code cá nhân cấp riêng cho nhân viên NGUYỄN VĂN TUẤN.',
  },
  {
    code: 'VCB-55412',
    staffCode: 'VCB-55412',
    personalGiftCode: 'GIFT-VCB-7721B',
    employeeName: 'TRẦN THỊ MAI PHƯƠNG',
    department: 'Khối Bán buôn - Chi nhánh Nha Trang',
    workEmail: 'phuong.ttm@vietcombank.com.vn',
    phone: '0903.445.667',
    idCard: '056195008899',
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
    notes: 'Suất tài trợ chính thức cấp riêng cho nhân viên TRẦN THỊ MAI PHƯƠNG.',
  },

  // 2. BIDV (Tài trợ 100% theo Hợp đồng #HD-BIDV-2026/VNE)
  {
    code: 'BIDV-88231',
    staffCode: 'BIDV-88231',
    personalGiftCode: 'GIFT-BIDV-992B',
    employeeName: 'LÊ THỊ THANH HƯƠNG',
    department: 'Khối Khách hàng Doanh nghiệp VIP',
    workEmail: 'huong.ltt@bidv.com.vn',
    phone: '0988.765.432',
    idCard: '001193005544',
    companyName: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam (BIDV)',
    discountPercent: 100,
    totalSlots: 500,
    usedSlots: 120,
    contractNumber: 'HD-BIDV-2026/VNE',
    contractCode: 'HD-BIDV-2026/VNE',
    isUnlimitedOrSponsored: true,
    sponsorNote: 'BIDV tài trợ 100% chi phí vé theo hợp đồng bảo lãnh giải',
    expiryDate: '10/08/2026',
    isUsed: false,
    notes: 'Mã nhân viên được duyệt đăng ký giải chạy của LÊ THỊ THANH HƯƠNG.',
  },
  {
    code: 'GIFT-BIDV-992B',
    staffCode: 'BIDV-88231',
    personalGiftCode: 'GIFT-BIDV-992B',
    employeeName: 'LÊ THỊ THANH HƯƠNG',
    department: 'Khối Khách hàng Doanh nghiệp VIP',
    workEmail: 'huong.ltt@bidv.com.vn',
    phone: '0988.765.432',
    idCard: '001193005544',
    companyName: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam (BIDV)',
    discountPercent: 100,
    totalSlots: 500,
    usedSlots: 120,
    contractNumber: 'HD-BIDV-2026/VNE',
    contractCode: 'HD-BIDV-2026/VNE',
    isUnlimitedOrSponsored: true,
    sponsorNote: 'BIDV tài trợ 100% chi phí vé theo hợp đồng bảo lãnh giải',
    expiryDate: '10/08/2026',
    isUsed: false,
    notes: 'Mã Gift cá nhân của LÊ THỊ THANH HƯƠNG.',
  },

  // 3. MB BANK (Hỗ trợ 50% tiền vé theo Hợp đồng #HD-MB-SPONSOR-2026)
  {
    code: 'MB-99120',
    staffCode: 'MB-99120',
    personalGiftCode: 'GIFT-MB-771C',
    employeeName: 'PHẠM QUỐC DŨNG',
    department: 'Khối Quản trị Rủi ro - MB Bank',
    workEmail: 'dungpq@mbbank.com.vn',
    phone: '0977.889.900',
    idCard: '036090001234',
    companyName: 'Ngân hàng Quân Đội (MB Bank)',
    discountPercent: 50,
    totalSlots: 300,
    usedSlots: 185,
    contractNumber: 'HD-MB-SPONSOR-2026',
    contractCode: 'HD-MB-SPONSOR-2026',
    isUnlimitedOrSponsored: false,
    sponsorNote: 'Công đoàn MB Bank hỗ trợ 50% tiền vé cho CBNV',
    expiryDate: '20/08/2026',
    isUsed: false,
    notes: 'Suất chạy được Công đoàn MB tài trợ 50% cho PHẠM QUỐC DŨNG.',
  },
  {
    code: 'GIFT-MB-771C',
    staffCode: 'MB-99120',
    personalGiftCode: 'GIFT-MB-771C',
    employeeName: 'PHẠM QUỐC DŨNG',
    department: 'Khối Quản trị Rủi ro - MB Bank',
    workEmail: 'dungpq@mbbank.com.vn',
    phone: '0977.889.900',
    idCard: '036090001234',
    companyName: 'Ngân hàng Quân Đội (MB Bank)',
    discountPercent: 50,
    totalSlots: 300,
    usedSlots: 185,
    contractNumber: 'HD-MB-SPONSOR-2026',
    contractCode: 'HD-MB-SPONSOR-2026',
    isUnlimitedOrSponsored: false,
    sponsorNote: 'Công đoàn MB Bank hỗ trợ 50% tiền vé cho CBNV',
    expiryDate: '20/08/2026',
    isUsed: false,
    notes: 'Mã Gift cá nhân MB Bank của PHẠM QUỐC DŨNG.',
  },

  // 4. VNPT (Chiết khấu 20% theo Hợp đồng #HD-VNPT-RUN-2026)
  {
    code: 'VNPT-44210',
    staffCode: 'VNPT-44210',
    personalGiftCode: 'GIFT-VNPT-552D',
    employeeName: 'ĐẶNG HOÀNG NAM',
    department: 'Trung tâm Dữ liệu & Điện toán đám mây VNPT',
    workEmail: 'namdh@vnpt.vn',
    phone: '0913.556.778',
    idCard: '025091007788',
    companyName: 'Tập đoàn Bưu chính Viễn thông Việt Nam (VNPT)',
    discountPercent: 20,
    totalSlots: 800,
    usedSlots: 210,
    contractNumber: 'HD-VNPT-RUN-2026',
    contractCode: 'HD-VNPT-RUN-2026',
    isUnlimitedOrSponsored: false,
    sponsorNote: 'Tập đoàn VNPT chiết khấu 20% theo hợp đồng đối tác',
    expiryDate: '23/08/2026',
    isUsed: false,
    notes: 'Mã nhân viên VNPT của ĐẶNG HOÀNG NAM.',
  },

  // 5. MÃ MẪU ĐÃ SỬ DỤNG ĐỂ KIỂM THỬ ANTI-CHEAT (CHỐNG DÙNG LẠI / GIAN LẬN)
  {
    code: 'VCB-ALREADY-USED',
    staffCode: 'VCB-ALREADY-USED',
    personalGiftCode: 'GIFT-USED-999',
    employeeName: 'HOÀNG VĂN KHÁNH',
    department: 'Chi nhánh Sài Gòn',
    workEmail: 'khanh.hv@vietcombank.com.vn',
    phone: '0909.111.222',
    idCard: '079089001122',
    companyName: 'Ngân hàng TMCP Ngoại Thương Việt Nam (Vietcombank)',
    discountPercent: 100,
    totalSlots: 1000,
    usedSlots: 342,
    contractNumber: 'HD-B2B-VCB-2026/VM',
    contractCode: 'HD-B2B-VCB-2026/VM',
    isUnlimitedOrSponsored: true,
    sponsorNote: 'Mã này đã kích hoạt vé trước đó',
    expiryDate: '15/08/2026',
    isUsed: true,
    usedBy: 'HOÀNG VĂN KHÁNH (BIB 42109)',
    usedAt: '08/08/2026 14:25',
    notes: 'Mã đã được sử dụng để đăng ký BIB 42109.',
  },
];


