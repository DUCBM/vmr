# HƯỚNG DẪN KẾT NỐI VÀ CHUYỂN ĐỔI SANG LARAVEL (PHP 8)

Dự án này được xây dựng theo kiến trúc **Static Frontend-First (React + Vite + Tailwind CSS)**, hoàn toàn độc lập với backend, không phụ thuộc vào database bên ngoài.

---

## 1. Cấu Trúc Mã Nguồn Frontend

```
src/
├── data/
│   └── mockData.ts          <-- Toàn bộ Mock Data tĩnh (Danh sách giải, VĐV, vé, ảnh, tin tức, user...)
├── services/
│   └── api.ts               <-- API Service Layer ĐỘC LẬP (Giả lập async Promise + 300ms delay)
├── types.ts                 <-- TypeScript Data Interfaces (Tương thích 1:1 với DTO / Resource Laravel)
├── components/              <-- Các Component UI React (Chỉ gọi dữ liệu qua services/api.ts)
└── App.tsx                  <-- Entry Point chính điều phối trạng thái ứng dụng
```

---

## 2. Quy Tắc Hoạt Động (Anti-Tight Coupling)

1. **Mọi Component CHỈ gọi dữ liệu qua `src/services/api.ts`**, tuyệt đối không import trực tiếp `mockData.ts`.
2. **Xử lý đầy đủ 4 trạng thái UI**:
   - `Loading`: Hiệu ứng Skeleton / Spinner trong khi chờ API response (300ms delay).
   - `Success`: Hiển thị dữ liệu, thông báo thành công, cấp mã QR, cập nhật giỏ hàng.
   - `Error`: Thông báo lỗi mạng hoặc dữ liệu không hợp lệ + Nút "Thử lại".
   - `Empty State`: Giao diện thông báo khi tìm kiếm không ra kết quả (BIB, cự ly, ảnh...).
3. **Form & Quản lý State**:
   - Validate hoàn chỉnh ở Client.
   - Khi tạo đăng ký mới / thêm giỏ hàng / thanh toán, dữ liệu được cập nhật tức thì vào Local State & LocalStorage.

---

## 3. Cách Kết Nối Với Laravel 11 (PHP 8) Khi Xuất Sang VS Code

Trong file `src/services/api.ts`, mỗi phương thức đều đã được chú thích sẵn Route Laravel tương ứng.

### Bước 1: Khởi tạo Laravel API
Trong dự án Laravel của bạn (`routes/api.php`):

```php
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\LeaderboardController;
use App\Http\Controllers\Api\PhotoController;
use App\Http\Controllers\Api\PricingController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\CheckinController;

Route::prefix('v1')->group(function () {
    // 1. Sự kiện
    Route::get('/events', [EventController::class, 'index']);
    Route::get('/events/{id}', [EventController::class, 'show']);

    // 2. Tin tức
    Route::get('/news', [NewsController::class, 'index']);
    Route::get('/news/{id}', [NewsController::class, 'show']);

    // 3. Bảng xếp hạng & Tra cứu VĐV
    Route::get('/leaderboard', [LeaderboardController::class, 'index']);
    Route::get('/runners/search', [LeaderboardController::class, 'search']);

    // 4. Thư viện ảnh
    Route::get('/photos', [PhotoController::class, 'index']);

    // 5. Giá vé & Lộ trình
    Route::get('/pricing/tiers', [PricingController::class, 'tiers']);
    Route::get('/pricing/addons', [PricingController::class, 'addons']);

    // 6. Xác thực (Laravel Sanctum)
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // 7. Đăng ký & Giỏ hàng (Bao gồm Trang đăng ký BIB /:racename/register)
    Route::get('/registrations/paid', [RegistrationController::class, 'getPaidBibs']);
    Route::get('/registrations/unpaid', [RegistrationController::class, 'getUnpaidBibs']);
    Route::post('/registrations', [RegistrationController::class, 'store']);
    Route::post('/{racename}/register/hold', [RegistrationController::class, 'holdBibSlot']); // Giữ chỗ 30 phút từ trang /:racename/register
    Route::post('/registrations/pay', [RegistrationController::class, 'pay']);
    Route::post('/cart/checkout', [CartController::class, 'checkout']);

    // 8. Tra cứu Check-in Expo
    Route::get('/checkin/lookup', [CheckinController::class, 'lookup']);
});
```

### Bước 1.1: Schema Database khuyến nghị cho bảng `bib_registrations`
```sql
CREATE TABLE bib_registrations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NULL,
    race_id VARCHAR(50) NOT NULL, -- e.g. 'nhatrang', 'danang'
    distance VARCHAR(20) NOT NULL, -- '42KM', '21KM', '10KM', '5KM'
    category VARCHAR(50) DEFAULT 'individual', -- 'individual', 'group', 'fpt', 'kun'
    runner_name VARCHAR(150) NOT NULL,
    gender ENUM('M', 'F') NOT NULL,
    dob DATE NOT NULL,
    id_card VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL,
    nationality VARCHAR(100) DEFAULT 'Việt Nam',
    province VARCHAR(100) NULL,
    bib_custom_name VARCHAR(12) NULL, -- Tên in trên số BIB
    target_pace VARCHAR(50) NULL, -- Sub 3:30, Sub 4:00...
    corral_group VARCHAR(50) NOT NULL, -- 'Corral A', 'Corral B', 'Corral C'
    shirt_size VARCHAR(10) NOT NULL, -- 'XS', 'S', 'M', 'L', 'XL', 'XXL'
    emergency_name VARCHAR(150) NOT NULL,
    emergency_phone VARCHAR(20) NOT NULL,
    blood_type VARCHAR(10) DEFAULT 'O',
    medical_notes TEXT NULL,
    waiver_health_signed BOOLEAN DEFAULT FALSE,
    waiver_terms_signed BOOLEAN DEFAULT FALSE,
    status ENUM('held', 'paid', 'cancelled') DEFAULT 'held',
    price_paid DECIMAL(12, 2) NOT NULL,
    expires_at TIMESTAMP NULL, -- 30 phút đếm ngược
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Bước 2: Chuyển đổi `src/services/api.ts` sang gọi API thực tế
Bạn chỉ cần thay thế hàm giả lập bằng `fetch` hoặc `axios`.

Ví dụ:
```typescript
// Trước (Giả lập delay 300ms với mock data):
async getAll(): Promise<ApiResponse<MarathonEventCity[]>> {
  await delay(300);
  return { data: [...EVENT_CITIES], success: true, status: 200 };
}

// Sau (Gọi API Laravel thực tế):
async getAll(): Promise<ApiResponse<MarathonEventCity[]>> {
  const res = await fetch('http://localhost:8000/api/v1/events');
  return await res.json();
}
```
Mọi Component UI của bạn sẽ tiếp tục hoạt động trơn tru mà không cần chỉnh sửa bất kỳ dòng code nào!
