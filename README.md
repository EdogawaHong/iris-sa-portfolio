# Iris Sa (Phượng Nguyễn) — Artist Portfolio

Trang web portfolio phong cách triển lãm tối giản (minimalist gallery) giới thiệu nghệ sĩ thị giác **Iris Sa (Phượng Nguyễn)** và các tác phẩm hội họa, gốm vẽ tay và sắp đặt không gian.

## Cấu trúc thư mục
- `index.html` — Khung trang, header, footer và các modal (Lightbox, đọc bài viết, CV).
- `styles.css` — Hệ thống giao diện tối giản (trắng–đen, lưới gallery, responsive cho desktop/tablet/mobile).
- `data.js` — Toàn bộ dữ liệu tiểu sử, tác phẩm, bộ sưu tập, triển lãm, bài viết (song ngữ **VI / EN**). Chỉ cần chỉnh file này để cập nhật nội dung.
- `app.js` — Điều hướng trang, lọc tác phẩm, slideshow, lightbox xem ảnh phóng to và chuyển đổi ngôn ngữ.
- `assets/images/` — Ảnh tác phẩm và không gian triển lãm.

## Chạy thử trên máy cá nhân
```bash
python3 -m http.server 8080
```
Sau đó mở `http://localhost:8080`.

## Đưa web lên internet miễn phí (không cần mua domain)
Vì đây là website tĩnh thuần HTML/CSS/JS (không cần build), bạn có thể deploy trong vài chục giây:
1. **Netlify Drop:** Truy cập https://app.netlify.com/drop và kéo-thả thẳng thư mục `iris-sa-portfolio` vào trình duyệt → nhận ngay link `*.netlify.app`.
2. **Vercel / Cloudflare Pages / GitHub Pages:** Đẩy thư mục lên GitHub rồi kết nối với Vercel (`*.vercel.app`), Cloudflare Pages (`*.pages.dev`) hoặc bật GitHub Pages (`*.github.io`).
