# Design System & UI Guidelines: Monochrome Technical Wireframe (PHP Zend Framework Edition)

> Tài liệu quy chuẩn giao diện dành cho **Cline (VS Code)** & Developer.  
> Khi đọc file này, AI **BẮT BUỘC** tuân thủ tuyệt đối cả về **Tech Stack (PHP Zend Framework MVC)** lẫn **Phong cách thiết kế Monochrome Technical Wireframe**.

---

## 1. Quy chuẩn Công nghệ (Tech Stack - BẮT BUỘC)
- **Backend & Kiến trúc:** **PHP sử dụng Zend Framework** theo mô hình **MVC** (`Controllers`, `Models`, `Views` với template **`.phtml`** và `Layout`).
- **TUYỆT ĐỐI KHÔNG DÙNG:** React, Next.js, Vue, Angular, TypeScript, JSX (`className`), Vite, Webpack, các framework SPA/Node.js khác, **và KHÔNG dùng Vanilla JS thuần** (`document.getElementById`, `document.querySelector`, `addEventListener`, `fetch`).
- **View & Template (`.phtml`):**
  - Toàn bộ giao diện viết bằng HTML5 + PHP nhúng trong file **`.phtml`** (`application/views/scripts/...` với ZF1 hoặc `module/.../view/...` với ZF2/3).
  - Tái sử dụng block giao diện bằng View Helper của Zend (`$this->partial(...)`, `$this->render(...)`), không viết React component.
  - Luôn escape dữ liệu đầu ra bằng helper của Zend View: `$this->escape($var)` (ZF1) hoặc `$this->escapeHtml($var)` (ZF2/3) để chống XSS.
- **Styling (Tailwind CSS):** Nhúng trong file **`layout.phtml`** qua CDN (hoặc file CSS biên dịch tĩnh tại `public/css/`), luôn dùng thuộc tính HTML chuẩn `class="..."` (tuyệt đối không dùng `className`):
  ```html
  <script src="https://cdn.tailwindcss.com"></script>
  ```
- **Tương tác phía Client (BẮT BUỘC dùng jQuery):**
  - Sử dụng **HTML Form (`GET`/`POST`)** đẩy về Controller Action của Zend hoặc **jQuery** (`$`, `$(document).ready(...)`, `.on(...)`, `$.ajax(...)`) đặt trong `public/js/` hoặc block `<script>` cuối view `.phtml`.
  - Nhúng jQuery trong **`layout.phtml`** (nếu dự án chưa có sẵn file local trong `public/js/`):
    ```html
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    ```
  - **Không viết Vanilla JS** (`document.querySelector`, `addEventListener`, `fetch`) — mọi xử lý DOM, toggle class, tính tiền, preview real-time và gọi AJAX phải viết bằng jQuery.
- **Bộ Icon (Lucide Icons - Không cần npm/React):**
  - Nhúng script Lucide CDN ở cuối thẻ `<body>` trong **`layout.phtml`**:
    ```html
    <script src="https://unpkg.com/lucide@latest"></script>
    <script>lucide.createIcons();</script>
    ```
  - Sử dụng trong file `.phtml` bằng thẻ `<i>`:
    ```html
    <i data-lucide="package" class="w-4 h-4 text-zinc-700 inline-block"></i>
    ```
  - Hoặc dùng **SVG Lucide inline** trực tiếp (`stroke="currentColor" stroke-width="2" fill="none"`).
  - Quy chuẩn kích thước icon: `w-3.5 h-3.5` (nút nhỏ/badge), `w-4 h-4` (tiêu đề/input), `w-5 h-5` (icon khối chính). Màu icon chỉ dùng đơn sắc (`text-zinc-900`, `text-zinc-700`, `text-zinc-500`, `text-white`).

---

## 2. Triết lý thiết kế (Design Philosophy)
- **Phong cách:** **Monochrome Technical Wireframe** (Wireframe kỹ thuật đơn sắc đen – trắng kết hợp cấu trúc Blueprint / Schematic tối giản).
- **Mục tiêu cốt lõi:** Ưu tiên tối đa sự rõ ràng của cấu trúc dữ liệu, luồng nghiệp vụ và độ tương phản.
- **Nguyên tắc phân cấp:** Tách khối bằng **đường viền sắc nét (`border`)** và **tương phản đen/trắng**, hạn chế tối đa bóng đổ dày và màu trang trí.

---

## 3. Hệ màu đơn sắc tuyệt đối (Strict Zinc Palette)

**Chỉ sử dụng thang màu `zinc` (`white`, `black`, `zinc-50` → `zinc-950`).**

| Vai trò | Tailwind Class | Ghi chú |
| :--- | :--- | :--- |
| **Nền trang tổng thể (Canvas)** | `bg-zinc-100` | Tạo độ nổi nhẹ cho các Card màu trắng |
| **Nền Card / Panel chính** | `bg-white` | Khu vực nội dung & form chính |
| **Nền phụ / Chi tiết lồng nhau** | `bg-zinc-50` | Vùng tóm tắt, ô nhập liệu mặc định, sub-card |
| **Header / Nút chính / Active** | `bg-zinc-950 text-white` hoặc `bg-zinc-900 text-white` | Điểm nhấn tương phản cao nhất |
| **Chữ tiêu đề & Số liệu chính** | `text-zinc-950` hoặc `text-zinc-900` | Rõ nét, độ tương phản cao |
| **Chữ nội dung (Body)** | `text-zinc-700` | Mô tả, hướng dẫn |
| **Chữ phụ / Nhãn meta / Ghi chú** | `text-zinc-500` hoặc `text-zinc-400` | Nhãn phụ, placeholder, disabled |
| **Đường kẻ chia bên trong** | `border-zinc-200` | Phân tách dòng, header của card |
| **Viền Card thường & Input** | `border border-zinc-300` | Độ dày `1px` |
| **Viền Card trọng tâm / Đang chọn** | `border-2 border-zinc-900` | Độ dày `2px`, đánh dấu trạng thái Selected/Focus |
| **Viền ghi chú / Vùng tùy chọn** | `border border-dashed border-zinc-300` | Phân biệt nội dung phụ / optional |

### Quy tắc CẤM về màu sắc
- **KHÔNG** dùng gradient (`bg-gradient-to-*`).
- **KHÔNG** dùng màu xanh dương (`blue-*`), xanh lá (`emerald-*`), vàng/cam (`amber-*`), hồng/tím (`pink-*`, `purple-*`) cho nền card, badge, nút bấm hay tag trạng thái.
- **Ngoại lệ duy nhất:** Chỉ dùng `text-red-600` (hoặc `border-red-300 text-red-700`) cho thông báo lỗi validation bắt buộc hoặc nút hủy/xóa mang tính cảnh báo.

---

## 4. Hệ thống Typography

Kết hợp giữa **`font-mono`** (tạo chất bản vẽ kỹ thuật/schematic) và **`font-sans`** (đọc văn bản dài):

- **`font-mono` bắt buộc dùng cho:**
  - Tiêu đề Section & Card: `font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-zinc-900`
  - Đánh số thứ tự cấu trúc: `01.`, `02.`, `A.`, `B.`, `1.`, `2.`
  - Nhãn trường dữ liệu (`<label>`), Badge/Tag, Số tiền (`tabular-nums`), Mã đơn hàng / ID, Nút bấm (`<button>`).
- **`font-sans` dùng cho:**
  - Đoạn văn bản giải thích, mô tả chi tiết, điều lệ dài (`text-xs` hoặc `text-sm leading-relaxed`).

---

## 5. Bộ Component `.phtml` Chuẩn (Copy-Ready Patterns)

### 5.1. Khung Card tiêu chuẩn
```html
<!-- Card thường (.phtml) -->
<div class="bg-white border border-zinc-300 rounded-lg p-5 font-mono space-y-4">
  <div class="flex items-center justify-between border-b border-zinc-200 pb-2">
    <h3 class="font-bold text-sm uppercase tracking-wider text-zinc-900 flex items-center gap-2">
      <i data-lucide="package" class="w-4 h-4 text-zinc-700"></i>
      <span>1. TIÊU ĐỀ KHỐI NỘI DUNG</span>
    </h3>
    <span class="text-[10px] text-zinc-500 uppercase">
      MÔ TẢ NGẮN / META
    </span>
  </div>
  <!-- Nội dung View .phtml -->
</div>

<!-- Card trọng tâm / Tóm tắt / Đang chọn -->
<div class="bg-white border-2 border-zinc-900 rounded-lg p-5 font-mono shadow-xs space-y-4">
  ...
</div>
```

### 5.2. Hệ thống Nút bấm (Buttons)
- **Primary CTA (Hành động chính):**
  ```html
  <button type="submit" class="px-6 py-3 bg-zinc-950 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer inline-flex items-center justify-center gap-2">
    Xác nhận & Tiếp tục
  </button>
  ```
- **Secondary Action (Hành động phụ):**
  ```html
  <button type="button" class="px-5 py-3 bg-white border-2 border-zinc-900 hover:bg-zinc-100 text-zinc-900 font-mono font-bold text-xs uppercase rounded transition-colors cursor-pointer inline-flex items-center justify-center gap-2">
    Lưu & Thêm mới
  </button>
  ```
- **Ghost / Back Button (Quay lại):**
  ```html
  <a href="<?= $this->url(...) ?>" class="px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer inline-block">
    ← Quay lại
  </a>
  ```
- **Utility / Test Button (Nút hỗ trợ test - BẮT BUỘC nhỏ gọn, tối giản, không gây rối mắt):**
  ```html
  <button type="button" class="px-2 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white rounded text-[10px] font-mono inline-flex items-center gap-1 cursor-pointer">
    Test fill
  </button>
  ```

### 5.3. Ô nhập liệu (Inputs & Selects)
```html
<input type="text" name="runner_name" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono text-zinc-900 focus:bg-white focus:border-zinc-900 outline-none transition-colors" />
```

### 5.4. Thẻ Lựa chọn (Selectable Radio/Option Card)
```html
<label class="p-3.5 border border-zinc-200 bg-white hover:border-zinc-400 has-[:checked]:border-2 has-[:checked]:border-zinc-900 has-[:checked]:bg-zinc-50 rounded-lg cursor-pointer transition-all flex items-center justify-between">
  <div class="flex items-center gap-3">
    <input type="radio" name="option_id" value="1" class="w-4 h-4 accent-zinc-900 cursor-pointer" />
    <span class="font-bold text-xs text-zinc-900 font-mono">Tên lựa chọn</span>
  </div>
  <span class="text-xs font-bold font-mono text-zinc-900">100.000 đ</span>
</label>
```

### 5.5. Nhãn / Badge (Tags)
- **KHÔNG dùng bo tròn dạng viên thuốc (`rounded-full`)** cho tag/badge hoặc nút bấm (chỉ dùng `rounded-full` cho chấm tròn chỉ báo nhỏ `w-2 h-2`).
  ```html
  <!-- Badge thường -->
  <span class="px-2 py-0.5 bg-zinc-100 border border-zinc-300 rounded text-[10px] font-mono font-bold text-zinc-800 uppercase">
    NHÃN THƯỜNG
  </span>

  <!-- Badge nhấn mạnh -->
  <span class="px-2.5 py-0.5 bg-zinc-900 text-white rounded text-[10px] font-mono font-bold uppercase">
    ĐÃ CHỌN
  </span>
  ```

### 5.6. Khối bóc tách chi tiết (Nested Breakdown Box)
```html
<div class="bg-zinc-50 border border-zinc-200 rounded p-3 text-xs font-mono space-y-1.5">
  <div class="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1">
    Chi tiết các mục đính kèm:
  </div>
  <div class="flex items-center justify-between py-0.5 border-b border-zinc-200/70 last:border-b-0">
    <span class="flex items-center gap-1.5 text-zinc-800">
      <span class="w-1.5 h-1.5 rounded-full bg-zinc-900"></span>
      <span>Tên mục / sản phẩm</span>
    </span>
    <span class="font-bold text-zinc-900 shrink-0">100.000 đ</span>
  </div>
</div>
```

### 5.7. Chuẩn viết Tương tác Client bằng jQuery
Mọi sự kiện UI (chọn card, cập nhật preview, tính tổng tiền, gọi AJAX tới Zend Controller) đều dùng **jQuery**:
```html
<script>
$(document).ready(function () {
  // Bắt sự kiện bằng jQuery (.on)
  $(document).on('click', '.js-select-option', function () {
    $('.js-select-option').removeClass('border-2 border-zinc-900 bg-zinc-50').addClass('border border-zinc-200 bg-white');
    $(this).removeClass('border border-zinc-200 bg-white').addClass('border-2 border-zinc-900 bg-zinc-50');
  });

  // Gọi API/Controller bằng $.ajax (không dùng fetch)
  $(document).on('click', '.js-submit-action', function () {
    $.ajax({
      url: '/api/endpoint',
      method: 'POST',
      dataType: 'json',
      data: { id: $(this).data('id') },
      success: function (res) {
        // Cập nhật DOM bằng jQuery và render lại icon nếu có thẻ <i data-lucide> mới
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }
    });
  });
});
</script>
```

---

## 6. Nguyên tắc UX bắt buộc khi triển khai
1. **Không chọn sẵn mặc định gây hiểu nhầm:** Các trường lựa chọn của người dùng (size, giới tính, tùy chọn cá nhân...) mặc định để trống để người dùng tự chọn.
2. **Hiển thị đúng ngữ cảnh từng bước:** Không hiển thị trước dữ liệu/số ngẫu nhiên chưa được cấp ở các bước đầu (dùng ký tự che `• • • •` kèm chú thích rõ ràng).
3. **Nút chức năng/thanh toán đặt đúng cấp độ:** Các lựa chọn mang tính tổng đơn (Phương thức thanh toán, Mã giảm giá) chỉ đặt ở bước Checkout tập trung (Giỏ hàng), không lặp lại ở từng item lẻ.
4. **Dữ liệu gắn kết chặt chẽ:** Mọi sản phẩm/dịch vụ mua kèm phải gắn trực tiếp với đối tượng sở hữu (gắn vào từng gói BIB/người nhận) và hiển thị bóc tách đầy đủ ở Giỏ hàng lẫn Tổng kết thanh toán.
5. **Tách bạch MVC theo chuẩn Zend Framework:** Logic nghiệp vụ xử lý trong Controller/Model/Service, View `.phtml` chỉ đảm nhiệm render giao diện + gọi helper escape dữ liệu an toàn.
