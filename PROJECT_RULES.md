# QUY TẮC PHÁT TRIỂN & HƯỚNG DẪN KHI CHUYỂN SANG VS CODE (FRONTEND + LARAVEL BACKEND)

Tài liệu này tổng hợp toàn bộ các quy tắc lập trình, kiến trúc thư mục, quy ước chuẩn (Coding Conventions) và lưu ý quan trọng khi bạn đưa mã nguồn này vào **VS Code** để tiếp tục phát triển giao diện cũng như xây dựng hệ thống **Backend PHP 8 / Laravel**.

---

## PHẦN 1: TỔNG QUAN KIẾN TRÚC & NGUYÊN TẮC CỐT LÕI

Dự án tuân thủ nghiêm ngặt mô hình **Decoupled Architecture (Frontend tách biệt hoàn toàn Backend)**:
- **Hiện tại**: Toàn bộ dự án là Single Page Application (SPA) viết bằng **React 18 + Vite + Tailwind CSS + TypeScript**, hoạt động 100% độc lập, không kết nối server và không phụ thuộc database.
- **Mục tiêu**: Bạn có thể preview, chỉnh sửa toàn bộ giao diện và flow tương tác (đặt vé, thanh toán, tìm kiếm BIB, thư viện ảnh...) hoàn chỉnh trên VS Code. Sau đó, viết backend bằng **Laravel 11 (PHP 8)** và chỉ cần thay đổi tầng kết nối tại `src/services/api.ts`.

---

## PHẦN 2: CẤU TRÚC THƯ MỤC VÀ TRÁCH NHIỆM

```text
├── src/
│   ├── components/            # UI Components (Header, Hero, Leaderboard, TicketPricing, ...)
│   ├── data/
│   │   ├── mockData.ts        # KHO DỮ LIỆU TĨNH DUY NHẤT (Sự kiện, vé, vđv, tin tức, tài khoản...)
│   │   └── mockData.js        # File bọc tương thích
│   ├── services/
│   │   ├── api.ts             # TẦNG API ĐỘC LẬP DUY NHẤT (Giả lập Promise + 300ms delay)
│   │   └── api.js             # File bọc tương thích
│   ├── types.ts               # Định nghĩa kiểu dữ liệu TS (Chuẩn hoá 1:1 với DTO/Model Laravel)
│   ├── App.tsx                # Quản lý Global State (activeCity, user, cart, modal popup...)
│   ├── main.tsx               # Entry point React
│   └── index.css              # Cấu hình Tailwind CSS
├── public/                    # Tài nguyên tĩnh (ảnh, logo, favicon)
├── .env.example               # Biến môi trường mẫu
├── vite.config.ts             # Cấu hình Vite
└── package.json               # Danh sách thư viện frontend
```

---

## PHẦN 3: CÁC QUY TẮC VÀNG KHI CODE TRÊN VS CODE

### Quy tắc 1: Cấm tuyệt đối Component import trực tiếp `mockData.ts`
- **SAI**: `import { EVENT_CITIES } from '../data/mockData';`
- **ĐÚNG**: `import { api } from '../services/api';` và gọi trong `useEffect` hoặc event handler:
  ```typescript
  useEffect(() => {
    api.events.getAll().then((res) => {
      if (res.success && res.data) {
        setEvents(res.data);
      }
    });
  }, []);
  ```
- **Lý do**: Khi bạn kết nối Laravel sau này, bạn **chỉ cần sửa 1 file duy nhất** là `src/services/api.ts` (đổi từ mock data sang `fetch` / `axios`), tất cả Component UI giữ nguyên 100% không cần đụng đến!

### Quy tắc 2: Luôn xử lý đủ 4 trạng thái UI (State Completeness)
Bất cứ component nào tải hoặc submit dữ liệu qua API đều phải có:
1. **Loading State**: Hiện Skeleton loading hoặc Spinner (icon `Loader2 animate-spin`) trong 300ms chờ đợi, không để giao diện bị giật cục.
2. **Success State**: Render giao diện dữ liệu, thông báo badge xanh hoặc modal thành công.
3. **Empty State**: Khi người dùng tìm kiếm không có kết quả (ví dụ tìm số BIB không tồn tại, bộ lọc không có VĐV) -> Hiển thị icon thân thiện + lời gợi ý rõ ràng.
4. **Error State**: Xử lý lỗi (nếu có) + nút "Thử lại" (`RefreshCw`).

### Quy tắc 3: Form Validation & Quản lý Local State
- Toàn bộ Form (Đăng nhập, Đăng ký BIB, Check-in vé, Thêm vào giỏ...) được validate chặt chẽ ở Client (Email regex, số điện thoại Việt Nam, cự ly, CCCD/Passport).
- Dữ liệu thêm mới, xoá, thanh toán được lưu trữ tạm thời trong React State + LocalStorage (`vm_mock_unpaid_bibs`, `vm_mock_paid_bibs`, `vm_mock_cart`) để bạn test trọn vẹn luồng trải nghiệm mà không bị mất khi reload trang.

### Quy tắc 4: Quy chuẩn giao diện (Tailwind CSS)
- Giữ phong cách Dark Mode thể thao, tương phản cao: nền `bg-zinc-950` / `bg-black`, viền `border-zinc-800`, chữ `text-zinc-100` / `text-zinc-400`.
- Màu nhận diện nổi bật: Cam thể thao (`orange-500` / `amber-500`) hoặc Xanh neon (`emerald-500`).
- Responsive Mobile-First: Các bảng dữ liệu (Leaderboard, Giỏ hàng) đều có phiên bản Card trên màn hình nhỏ `< 768px` và dạng Table trên màn hình lớn `>= 768px`.

---

## PHẦN 4: HƯỚNG DẪN TỪNG BƯỚC NỐI SANG BACKEND LARAVEL (PHP 8)

Khi bạn đã hoàn thành giao diện trong VS Code và muốn kích hoạt backend Laravel:

### Bước 1: Khởi tạo Project Laravel 11
```bash
composer create-project laravel/laravel marathon-backend
cd marathon-backend
php artisan install:api # Cài đặt Laravel Sanctum & routes/api.php
```

### Bước 2: Chuẩn hoá định dạng JSON Response trong Laravel
Frontend đang sử dụng chuẩn phản hồi `ApiResponse<T>`:
```typescript
interface ApiResponse<T> {
  data?: T;
  message?: string;
  success: boolean;
  status: number;
}
```
Trong Laravel, hãy tạo một Base Controller hoặc Helper Trait để trả về đúng cấu trúc này:
```php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;

class BaseApiController extends Controller
{
    public function sendSuccess($data = null, $message = 'Thành công', $status = 200)
    {
        return response()->json([
            'success' => true,
            'status' => $status,
            'message' => $message,
            'data' => $data
        ], $status);
    }

    public function sendError($message = 'Có lỗi xảy ra', $status = 400, $errors = null)
    {
        return response()->json([
            'success' => false,
            'status' => $status,
            'message' => $message,
            'errors' => $errors
        ], $status);
    }
}
```

### Bước 3: Khai báo Routes trong `routes/api.php` của Laravel
```php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\RunnerController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\PhotoController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\AuthController;

Route::prefix('v1')->group(function () {
    // Sự kiện
    Route::get('/events', [EventController::class, 'index']);
    Route::get('/events/{id}', [EventController::class, 'show']);

    // Tin tức
    Route::get('/news', [NewsController::class, 'index']);

    // VĐV & Bảng xếp hạng
    Route::get('/leaderboard', [RunnerController::class, 'leaderboard']);
    Route::get('/runners/search', [RunnerController::class, 'search']);

    // Thư viện ảnh
    Route::get('/photos', [PhotoController::class, 'index']);

    // Auth
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);
    
    // Đăng ký & Giỏ hàng
    Route::get('/registrations/paid', [RegistrationController::class, 'paidBibs']);
    Route::get('/registrations/unpaid', [RegistrationController::class, 'unpaidBibs']);
    Route::post('/registrations', [RegistrationController::class, 'store']);
    Route::post('/registrations/pay', [RegistrationController::class, 'pay']);
    Route::post('/cart/checkout', [CartController::class, 'checkout']);
});
```

### Bước 4: Cấu hình CORS trong Laravel
Trong `config/cors.php`, cho phép domain Vite frontend kết nối:
```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://localhost:3000', 'http://localhost:5173'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

### Bước 5: Đổi `src/services/api.ts` sang gọi Laravel API thực
Tạo file `.env` ở Frontend:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Sau đó trong `src/services/api.ts`, bạn chỉ việc thay ruột hàm:
```typescript
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const api = {
  events: {
    async getAll(): Promise<ApiResponse<MarathonEventCity[]>> {
      // GỌI LARAVEL API THỰC TẾ:
      const res = await fetch(`${BASE_URL}/events`);
      return await res.json();
    },
    // ... các hàm khác tương tự
  }
};
```

---

## PHẦN 5: CÁC LƯU Ý KHI CHẠY TRÊN MÁY TÍNH CÁ NHÂN (VS CODE)

1. **Môi trường yêu cầu**:
   - Node.js version 18 trở lên (`node -v`).
   - Trình quản lý gói: `npm` hoặc `bun` hoặc `yarn`.
2. **Cài đặt thư viện**:
   ```bash
   npm install
   ```
3. **Khởi chạy ứng dụng**:
   ```bash
   npm run dev
   ```
   Trang web sẽ chạy ở địa chỉ `http://localhost:3000` hoặc `http://localhost:5173`.
4. **Kiểm tra cú pháp & build**:
   ```bash
   npm run build
   ```
   Nếu build thành công, toàn bộ file production sẽ nằm trong thư mục `dist/`.

---

## PHẦN 6: QUY TẮC XỬ LÝ FOLDER ARTIFACTS KHI EXPORT RA MÁY

- Thư mục `.aistudio/artifacts/` hoặc `artifacts/` là **thư mục nội bộ của môi trường AI Studio Build** (dùng lưu trữ plans, drafts, và ảnh do AI tạo).
- **Khi copy hoặc clone code sang VS Code**:
  - Bạn **KHÔNG CẦN** giữ thư mục `.aistudio/`. Bạn có thể xoá hoặc bỏ qua nó.
  - Các tài nguyên ảnh cần thiết cho dự án đã được tích hợp trực tiếp qua Unsplash URL chất lượng cao hoặc thư mục `public/`.
  - Nên thêm `.aistudio/` vào file `.gitignore` nếu bạn đưa dự án lên GitHub.
