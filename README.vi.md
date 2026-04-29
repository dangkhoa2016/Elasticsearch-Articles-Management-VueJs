# Quản lý Bài viết Elasticsearch

> 🌐 Language / Ngôn ngữ: [English](README.md) | **Tiếng Việt**

Bảng điều khiển quản trị (Admin panel) phía Frontend để quản lý bài viết, tác giả, danh mục và bình luận thông qua Elasticsearch Articles API. Ứng dụng được xây dựng bằng Vue 2, BootstrapVue, Vuex và Vue Router, cung cấp giao diện quản lý trên trình duyệt cho hệ sinh thái tìm kiếm bài viết.

---

## Tổng quan

Dự án này là giao diện quản lý (UI) cho nền tảng bài viết. Nó kết nối với backend API và cho phép người dùng:

- Duyệt và tìm kiếm dữ liệu liên quan đến bài viết
- Tạo và chỉnh sửa bài viết
- Quản lý tác giả và danh mục
- Kiểm duyệt và chỉnh sửa bình luận
- Cấu hình endpoint của backend API ngay trên giao diện

Mặc dù dự án bao gồm hạ tầng dữ liệu giả (mock) tại thư mục `src/@fake-db`, hiện tại nó đã được cấu hình để gửi các yêu cầu trực tiếp đến dịch vụ backend thật.

---

## Tính năng

- **Quản lý bài viết**: Xem danh sách, tạo mới, chỉnh sửa và xem chi tiết.
- **Quản lý tác giả**: Xem danh sách, tạo mới, chỉnh sửa và xem chi tiết.
- **Quản lý danh mục**: Xem danh sách, tạo mới, chỉnh sửa và xem chi tiết.
- **Quản lý bình luận**: Xem danh sách, chỉnh sửa và xem chi tiết.
- **Dữ liệu**: Phân trang, sắp xếp và tìm kiếm theo từ khóa trong các bảng dữ liệu.
- **Biểu mẫu thông minh**: Các form bài viết có khả năng nhận diện mối quan hệ (chọn danh mục, ngữ cảnh tác giả/danh mục).
- **Cấu hình Endpoint**: Màn hình thiết lập để thay đổi địa chỉ backend API mục tiêu.
- **Trải nghiệm người dùng**: Thông báo (toast), xác thực biểu mẫu (validation) và bố cục admin tương thích (responsive).
- **Điều hướng**: Bố cục menu ngang với các thành phần UI có thể tái sử dụng.

---

## Công nghệ sử dụng (Tech Stack)

| Thành phần | Công nghệ |
|---|---|
| Framework | Vue 2.7 |
| Quản lý trạng thái | Vuex 3 |
| Điều hướng (Routing) | Vue Router 3 |
| Thư viện UI | BootstrapVue |
| Định dạng (Styling) | SCSS, Bootstrap 4 |
| HTTP Client | Axios |
| Biểu mẫu & Xác thực | VeeValidate, Vue Composition API |
| Bảng & Danh sách | BootstrapVue tables, Vue Select |
| Chọn ngày tháng | vue-flatpickr-component |
| Thông báo | Vue Toastification, SweetAlert2 |
| Công cụ đóng gói | Vue CLI 5, Babel, ESLint |

---

## Kiến trúc

Ứng dụng tuân theo cấu trúc Vue SPA tiêu chuẩn:

```text
Views (Giao diện)
  -> reusable UI components (Các thành phần UI tái sử dụng)
  -> Vuex store actions (Hành động trong kho lưu trữ)
  -> Axios requests (Yêu cầu HTTP)
  -> Elasticsearch Articles API (Giao diện lập trình phía Backend)
```

Các lớp chính:

- `src/router`: Các tuyến đường của ứng dụng và điều hướng cấp trang.
- `src/store`: Các module Vuex cho bài viết, tác giả, danh mục, bình luận và cài đặt ứng dụng.
- `src/views`: Các trang giao diện cho quy trình CRUD và màn hình chi tiết.
- `src/layouts`: Các khung bố cục đầy đủ, ngang và dọc.
- `src/libs`: Thiết lập Axios và đăng ký plugin UI.
- `src/@core`: Các tiện ích hệ thống thiết kế dùng chung, hỗ trợ bố cục, bộ lọc và xác thực.
- `src/@fake-db`: Thiết lập bộ chuyển đổi dữ liệu giả, hiện đang được cấu hình ở chế độ chuyển tiếp (pass-through).

---

## Các Module chính

### Bài viết (Articles)
- Danh sách bài viết có phân trang và tìm kiếm.
- Tạo bài viết mới.
- Chỉnh sửa bài viết hiện có.
- Xem chi tiết bài viết.
- Hiển thị bình luận của bài viết.
- Gán danh mục trong quá trình chỉnh sửa.

### Tác giả (Authors)
- Danh sách tác giả có phân trang và tìm kiếm.
- Tạo tác giả mới từ biểu mẫu thanh bên (sidebar).
- Chỉnh sửa và xem hồ sơ tác giả.
- Điều hướng từ trang tác giả đến các bài viết liên quan.

### Danh mục (Categories)
- Danh sách danh mục có phân trang và tìm kiếm.
- Tạo danh mục từ biểu mẫu thanh bên.
- Chỉnh sửa và xem chi tiết danh mục.
- Điều hướng từ trang danh mục đến các bài viết liên quan.

### Bình luận (Comments)
- Danh sách bình luận có phân trang và tìm kiếm.
- Xem chi tiết bình luận.
- Chỉnh sửa bình luận hiện có.
- Điều hướng từ bình luận quay lại bài viết liên quan.

### Cài đặt (Settings)
- Cập nhật endpoint của backend API mà ứng dụng sử dụng.
- Hữu ích khi chuyển đổi giữa môi trường local, Codespaces, staging hoặc production.

---

## Tích hợp Backend

Giao diện này được thiết kế để hoạt động với dự án **Articles API**.

Các module store sẽ gọi đến các endpoint như:
- `/api/articles`
- `/api/authors`
- `/api/categories`
- `/api/comments`

URL cơ sở (base URL) của endpoint được lưu trữ trong module Vuex `app` và có thể thay đổi từ trang Cài đặt bên trong ứng dụng.

Theo mặc định, dự án chứa một endpoint được cấu hình sẵn trong `src/store/app/index.js`. Nếu bạn đang chạy backend cục bộ, hãy cập nhật endpoint thành:
```text
http://localhost:8080
```
Hoặc sử dụng trang Cài đặt trong ứng dụng để trỏ UI đến backend đang chạy của bạn.

---

## Lớp dữ liệu giả (Mock Layer)

Dự án bao gồm thiết lập bộ chuyển đổi dữ liệu giả trong `src/@fake-db`.

Hành vi hiện tại:
- Bộ chuyển đổi dữ liệu giả đã được khởi tạo.
- Các yêu cầu được chuyển tiếp trực tiếp đến mạng (network).
- Các tệp dữ liệu giả cục bộ có tồn tại nhưng không chủ động chặn (intercept) các cuộc gọi API.

Điều này có nghĩa là ứng dụng mặc định hoạt động như một API client thực thụ.

---

## Bắt đầu sử dụng

### Yêu cầu hệ thống
- Khuyến nghị Node.js 18+
- npm
- Một instance đang chạy của backend Elasticsearch Articles API

### Cài đặt dependencies
```bash
npm install
```

### Chạy server phát triển
```bash
npm run serve
```
Ứng dụng sẽ khởi chạy với Vue CLI dev server.

### Build cho môi trường production
```bash
npm run build
```

### Kiểm tra lỗi code (Lint)
```bash
npm run lint
```

---

## Các tập lệnh (Scripts) có sẵn

| Lệnh | Mô tả |
|---|---|
| `npm run serve` | Khởi động server phát triển |
| `npm run build` | Đóng gói ứng dụng cho production |
| `npm run lint` | Chạy ESLint |

---

## Tổng quan về Điều hướng (Routing)

Ứng dụng định nghĩa các tuyến đường cho các khu vực sau:

- `/` - Trang chủ
- `/settings` - Cài đặt endpoint backend
- `/articles/list` - Danh sách bài viết
- `/articles/new` - Tạo bài viết
- `/articles/edit/:id` - Chỉnh sửa bài viết
- `/articles/view/:id` - Chi tiết bài viết
- `/categories/list` - Danh sách danh mục
- `/categories/edit/:id` - Chỉnh sửa danh mục
- `/categories/view/:id` - Chi tiết danh mục
- `/authors/list` - Danh sách tác giả
- `/authors/edit/:id` - Chỉnh sửa tác giả
- `/authors/view/:id` - Chi tiết tác giả
- `/comments/list` - Danh sách bình luận
- `/comments/edit/:id` - Chỉnh sửa bình luận
- `/comments/view/:id` - Chi tiết bình luận

Các tuyến đường không xác định sẽ được chuyển hướng đến trang 404 tùy chỉnh.

---

## Quản lý trạng thái (State Management)

Các module Vuex được chia theo lĩnh vực (domain):

- `app`: Trạng thái UI toàn cục, tin nhắn xác nhận, endpoint hiện tại, các điểm ngắt tương thích (responsive breakpoints).
- `app-config`: Cấu hình bố cục và giao diện (theme).
- `articles`: Các hành động lấy/tạo/cập nhật bài viết.
- `authors`: Các hành động lấy/tạo/cập nhật tác giả.
- `categories`: Các hành động lấy/tạo/cập nhật danh mục.
- `comments`: Các hành động lấy/tạo/cập nhật bình luận.
- `vertical-menu`: Trạng thái điều hướng menu dọc.

Mỗi module dữ liệu bao bọc các lời gọi Axios đến backend API và cung cấp trạng thái tải (loading state) cho bảng và biểu mẫu.

---

## Cấu trúc dự án

```text
Elasticsearch-Articles-Management-VueJs/
├── public/                 # File HTML tĩnh và tài nguyên bộ nạp (loader)
├── src/
│   ├── @core/              # Hệ thống UI chung, helpers, bộ lọc, tiện ích bố cục
│   ├── @fake-db/           # Thiết lập Axios mock và dữ liệu mẫu
│   ├── assets/             # Hình ảnh và tài nguyên SCSS
│   ├── layouts/            # Khung bố cục ứng dụng và các thành phần navbar
│   ├── libs/               # Thiết lập Axios và plugin
│   ├── navigation/         # Định nghĩa điều hướng ngang và dọc
│   ├── router/             # Cấu hình Vue Router
│   ├── store/              # Các module Vuex
│   ├── views/              # Các trang tính năng và màn hình CRUD
│   ├── App.vue             # Component gốc
│   └── main.js             # Khởi tạo ứng dụng
├── themeConfig.js          # Cấu hình giao diện và bố cục
├── vue.config.js           # Cấu hình Vue CLI và webpack
└── package.json            # Các tập lệnh và dependencies
```

---

## Ghi chú về UI

- Ứng dụng sử dụng bố cục quản trị tương thích với các thành phần BootstrapVue.
- Hầu hết các trang danh sách đều hỗ trợ tìm kiếm, phân trang và các hành động trên từng dòng.
- Biểu mẫu sử dụng các công cụ hỗ trợ xác thực và thông báo toast để phản hồi người dùng.
- Trang chủ hiện vẫn chứa nội dung mẫu (template starter), trong khi các phần quản lý tài nguyên là những phần chức năng chính của ứng dụng.

---

## Dự án liên quan

Frontend này được thiết kế để hoạt động cùng với dự án backend đi kèm:
- **Elasticsearch Articles API - Node.js**

Cùng với nhau, hai dự án này cung cấp một quy trình quản lý và tìm kiếm bài viết hoàn chỉnh.

---

## Bản quyền (License)

Kho lưu trữ này hiện chưa công khai giấy phép cụ thể trong README. Hãy thêm một giấy phép nếu bạn có kế hoạch phân phối hoặc tái sử dụng mã nguồn này một cách công khai.
