export type EventPhase = 'pre-race' | 'prep-race' | 'post-race';
export type RacekitStatus = 'upcoming' | 'distributing' | 'closed';

export interface MarathonEventCity {
  id: string;
  name: string;
  date: string;
  active?: boolean;
  isCompleted?: boolean;
  status?: 'upcoming' | 'registering' | 'completed';
}

export interface SponsorItem {
  name: string;
  tier: 'organizer' | 'gold' | 'bronze' | 'other';
  logoPlaceholder: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  category: string;
  bibs?: string[];
  dimensions?: string;
}

export interface RunnerRank {
  rank: number;
  name: string;
  bib: string;
  finishTime: string;
  pace: string;
  gender: 'M' | 'F';
  distance: '42K' | '21K' | '10K' | '5K';
  avatar?: string;
}

export interface PricingTier {
  distance: string;
  price: string;
  priceNum: number;
  highlight?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date?: string;
  readTime?: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  location: string;
  description?: string;
  badgeType?: 'racekit' | 'start' | 'close' | 'ceremony';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  bibNumber?: string;
  distance?: '42KM' | '21KM' | '10KM' | '5KM';
  club?: string;
  idCard?: string;
  tier: 'Standard' | 'Silver' | 'Gold' | 'VIP';
  completedRaces?: number;
  qrCode?: string;
}

export interface RegisteredBibItem {
  id: string;
  bibNumber: string;
  runnerName: string;
  distance: string;
  raceName: string;
  raceDate: string;
  shirtSize: string;
  registrationDate: string;
  qrCode: string;
  pricePaid: number;
  status: 'confirmed' | 'checked_in';
}

export interface AttachedMerchItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;
}

export interface UnpaidBibItem {
  id: string;
  runnerName: string;
  bibName?: string;
  distance: string;
  category: string;
  gender?: string;
  shirtType?: string;
  shirtSize: string;
  finisherShirtSize?: string;
  price: number;
  totalAmount?: number;
  registrationTime: string;
  expiresAt: string;
  selected?: boolean;
  selectedVipBib?: string;
  vipBibPrice?: number;
  selectedHotelName?: string;
  hotelRoomType?: string;
  hotelPrice?: number;
  shuttleBusQty?: number;
  shuttleBusPrice?: number;
  merchItems?: AttachedMerchItem[];
}

export interface CartItem {
  id: string;
  type: 'ticket' | 'addon';
  title: string;
  subtitle?: string;
  distance?: string;
  category?: string; // 'individual' | 'group' | 'fpt'
  shirtSize?: string;
  runnerName?: string;
  bibName?: string;
  price: number;
  quantity: number;
  iconName?: string;
}

export interface AddonItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'addon' | 'merch' | 'service';
  iconName: string;
}

export interface RunningGroup {
  id: string;
  name: string;
  code: string;
  leaderName: string;
  leaderPhone?: string;
  leaderEmail?: string;
  memberCount: number;
  targetCount: number;
  discountPercent: number;
  isPrivate: boolean;
  passcode: string; // Mandatory PIN for all groups
  isLocked?: boolean; // When true, no new members can join even with PIN
  paymentMode?: 'leader_bulk' | 'self_pay';
  approvedCount?: number;
  pendingCount?: number;
  cityId?: string;
  description?: string;
}

export interface FptStaffVerification {
  fullName: string;
  phone: string;
  email: string;
  unit: string; // FSOFT, FTEL, FO, VnExpress, FIS, FRT, FE, FCI, Synnex
  staffCode: string;
  isVerified: boolean;
  verificationCode?: string;
  otp?: string;
}

export interface GroupDiscountTier {
  minMembers: number;
  maxMembers: number;
  discountPercent: number;
  label: string;
}

export interface GroupMember {
  id: string;
  groupId: string;
  runnerName: string;
  phone: string;
  email: string;
  idCard: string;
  distance: string;
  shirtSize: string;
  bibName?: string;
  price?: number;
  status: 'approved' | 'pending';
  joinedAt: string;
}

export interface CorporateGiftCode {
  code: string;
  staffCode?: string; // Mã nhân viên cá nhân (Staff Code)
  personalGiftCode?: string; // Mã gift code cá nhân do công ty cấp
  employeeName?: string; // Họ tên nhân sự được cấp suất
  department?: string; // Phòng ban / Chi nhánh
  workEmail?: string; // Email công vụ của nhân sự
  phone?: string; // Số điện thoại nhân sự
  idCard?: string; // CCCD nhân sự
  companyName: string;
  discountPercent: number;
  totalSlots: number;
  usedSlots: number;
  contractNumber: string;
  contractCode?: string;
  isUnlimitedOrSponsored: boolean;
  sponsorNote?: string;
  expiryDate?: string;
  notes?: string;
  isUsed?: boolean; // Trạng thái đã dùng chưa (Chống cheat / dùng lại)
  usedBy?: string;
  usedAt?: string;
}

export interface KunKidsRegistration {
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  parentIdCard: string;
  relationship: 'father' | 'mother' | 'guardian';
  kidName: string;
  kidDob: string; // YYYY-MM-DD
  kidGender: 'M' | 'F';
  kidShirtSize: 'SIZE_6' | 'SIZE_8' | 'SIZE_10' | 'SIZE_12';
  kidBibName: string;
}

