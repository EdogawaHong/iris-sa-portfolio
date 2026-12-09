# Iris Sa (Phượng Nguyễn) — Artist Portfolio & Firebase CMS

Website portfolio tối giản kèm hệ thống quản trị nội dung động (Admin CMS) chạy trên **Firebase** (Cloud Firestore + Firebase Auth + Firebase Hosting).

- **Website công khai:** https://irissa.web.app
- **Trang quản trị (Admin CMS):** https://irissa.web.app/admin
- **Firebase Project:** `iris-sa-art` (tài khoản `eh.hongnt@gmail.com`)

## Tính năng quản lý động trên Firebase
Đăng nhập vào `/admin` bằng tài khoản Google **`eh.hongnt@gmail.com`** để trực tiếp cập nhật:
1. **Mô tả, Tiểu sử, Ghi chú giám tuyển, Thông báo triển lãm nổi bật, Footer & CV** (`site_settings/main`)
2. **Danh sách Banner Hero** (`banners`)
3. **Danh sách Tác phẩm** (`artworks`) — hỗ trợ tải ảnh từ máy tính (tự nén miễn phí), dán link ảnh hoặc chọn ảnh có sẵn
4. **Bộ sưu tập** (`collections`)
5. **Tin tức & Thư viện** (`articles`)
6. **Triển lãm & Hội chợ nghệ thuật** (`exhibitions`)
7. **Tin nhắn Liên hệ** (`inquiries`) — tự động lưu khi khách gửi biểu mẫu ở trang `/contact`

## Deploy lại sau khi chỉnh sửa code
```bash
npx -y firebase-tools@latest deploy --only hosting --project iris-sa-art
npx -y firebase-tools@latest deploy --only firestore:rules --project iris-sa-art
```
