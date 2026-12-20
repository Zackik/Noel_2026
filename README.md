# 🎄 Noel 2026 – Thiệp Giáng Sinh gửi chị Cat

Một trang web thiệp Giáng Sinh nhỏ được tạo riêng để gửi lời chúc và những điều dễ thương đến chị Cat. Dự án sử dụng HTML, CSS và JavaScript thuần, không cần framework hay backend.

<p align="center">
  <a href="https://noel2026-rho.vercel.app/">
    <strong>🎁 Xem thiệp Noel trực tiếp</strong>
  </a>
</p>

## 🎬 Video demo

Video ghi lại trải nghiệm của trang thiệp:

https://github.com/user-attachments/assets/04384c79-1392-4d46-9e8d-fcdddaa191b1

## ✨ Tính năng

- **Giao diện Giáng Sinh:** phong cách nhẹ nhàng với màu sắc và chi tiết trang trí theo chủ đề Noel.
- **Hiệu ứng tuyết rơi:** tuyết chuyển động trên trang và hiệu ứng tuyết khi tương tác.
- **Lá thư tương tác:** mở lá thư để đọc lời nhắn dành riêng cho chị Cat.
- **Khu vực kỷ niệm:** hiển thị hình ảnh và những lời nhắn nhỏ.
- **Hiệu ứng gửi cái ôm:** nhấn nút để hiển thị lời nhắn cùng hiệu ứng trái tim.
- **Nhạc nền:** có thể bật hoặc tắt nhạc.
- **Hỗ trợ thiết bị di động:** bố cục có viewport responsive.

## 🛠️ Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| HTML5 | Cấu trúc nội dung |
| CSS3 | Giao diện, bố cục và animation |
| JavaScript | Tương tác và hiệu ứng |
| MP3 | Nhạc nền |
| Vercel | Triển khai website tĩnh |

## 📁 Cấu trúc dự án

```text
Noel_2026/
├── assets/
│   ├── anh-chung.png
│   ├── anh-em.png
│   ├── anh-chung-mini.png
│   └── santa-reindeer-cutout.png
├── Download.mp3
├── index.html
├── style.css
└── script.js
```

## 🚀 Chạy dự án trên máy

Dự án là website tĩnh nên không cần cài đặt package hoặc khởi động backend.

1. Clone repository:

   ```bash
   git clone https://github.com/Zackik/Noel_2026.git
   ```

2. Mở thư mục dự án:

   ```bash
   cd Noel_2026
   ```

3. Mở `index.html` bằng trình duyệt.

Bạn cũng có thể mở thư mục bằng VS Code và sử dụng extension **Live Server** để chạy trang trong quá trình phát triển.

## 🎨 Tùy chỉnh nội dung

- **Nội dung và lời chúc:** chỉnh sửa tiêu đề, lời nhắn và nội dung lá thư trong `index.html`.
- **Hình ảnh:** thay ảnh trong thư mục `assets/`; giữ đúng tên file đang được tham chiếu trong HTML.
- **Giao diện:** chỉnh màu sắc, typography, khoảng cách và hiệu ứng trong `style.css`.
- **Tương tác:** chỉnh hiệu ứng tuyết, mở thư, gửi cái ôm và điều khiển nhạc trong `script.js`.
- **Nhạc nền:** thay `Download.mp3` nếu muốn sử dụng bản nhạc khác.

## ☁️ Deploy trên Vercel

Website có thể được triển khai trực tiếp từ repository GitHub:

1. Đăng nhập [Vercel](https://vercel.com/).
2. Chọn **Add New → Project** và import repository `Zackik/Noel_2026`.
3. Chọn Framework Preset **Other**.
4. Để trống Build Command và Output Directory vì đây là website HTML/CSS/JS tĩnh.
5. Nhấn **Deploy**.

**Live website:** https://noel2026-rho.vercel.app/

---

<p align="center">
  Made with ❤️ and a little Christmas magic.
  <br />
  <strong>Merry Christmas 2026! 🎅🎄</strong>
</p>
