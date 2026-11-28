# vj-vituarl-home

Website giới thiệu VJ-Vituarl: thông điệp, tính năng, bảng giá Free / Pro / Studio, hỏi đáp, liên hệ.

- Trang tĩnh (`index.html` + `style.css`, vài dòng JS cho nút liên hệ), không cần build.
- Đăng bằng **GitHub Pages** từ nhánh `main`. Merge vào `main` là trang tự cập nhật sau 1–2 phút.
- Nút tải trỏ tới bản mới nhất ở [VJ-Ultra/vj-vituarl-releases](https://github.com/VJ-Ultra/vj-vituarl-releases/releases/latest), không cần sửa trang khi phát hành bản mới.
- Mọi câu mô tả tính năng phải có trong README / code của app. **Không** đưa lên tính năng chưa có (MIDI, video native/NDI, logo công ty trên trang MC), không bịa lời khách khen hay số liệu.

## Điền thông tin liên hệ

Cuối `index.html`, sửa đúng một dòng:

```js
var LIEN_HE = { zalo: '0901234567', dienThoai: '0901 234 567', email: 'ban-hang@...' };
```

Mọi nút "Nhắn Zalo", "Gọi điện", "Gửi email" trên trang tự dùng thông tin này. Khi còn để trống, các nút cuộn xuống mục Liên hệ và trang hiện "đang được cập nhật". **Chưa quảng bá trang khi chưa điền.**

## Ảnh / video (thư mục `media/`)

Tất cả chụp / quay từ **app thật (bản 0.1.0)** chạy trên Windows, với project demo «Tiệc cưới Minh & Lan» dựng bằng đúng mẫu Tiệc cưới của app. Ảnh nền, nhạc và tên người trong demo là dữ liệu mẫu tự tạo (không dùng ảnh/nhạc có bản quyền).

| File | Nội dung | Dùng ở |
|---|---|---|
| `demo.mp4` (48 giây, không tiếng) + `demo-poster.jpg` | App bên trái + trang MC trên điện thoại bên phải: chuyển mục, hiện lower-third, đồng hồ đếm ngược. Có chú thích tiếng Việt | Đầu trang |
| `app-tong-quan.jpg` | Màn hình chính với mẫu Tiệc cưới | Một app thay 5 phần mềm |
| `dien-thoai-mc.jpg` | Trang MC trên điện thoại | MC luôn biết còn bao nhiêu giây |
| `bao-cao-sau-show.jpg` | Báo cáo sau show do app xuất (**dữ liệu minh hoạ**) | Show đúng giờ |
| `kiem-tra-truoc-show.jpg` | Hộp thoại Kiểm tra trước show | Không khoá giữa show |
| `lower-third.jpg` | Màn chiếu hiện tên người phát biểu | Tất cả tính năng |
| `og-image.jpg` (1200×630) | Ảnh xem trước khi chia sẻ link Zalo / Facebook | Thẻ `og:image` |

Chưa có: video **hướng dẫn có lời thoại** (Marketing quay), ảnh màn hình sân khấu / tường lời chúc. Khi thêm ảnh: dùng `<figure class="anh">` + `<img ... width height loading="lazy">` + `<figcaption>`, nén JPG < 250 KB.

Sau khi merge, kiểm tra ảnh chia sẻ bằng Facebook Sharing Debugger (Zalo có thể lưu ảnh cũ vài giờ).

## Giá

Bảng giá đang hiện **giá mở bán** (Pro 1.200.000 đ, vé 3 ngày 129.000 đ, Studio 4.900.000 đ) theo `docs/go-live/02-bang-gia.md` của repo VJ-Vituarl. Đổi giá: sửa bảng `#bang-gia` và khối `ld+json` ở đầu `index.html`.

## Sửa trang

Mở `index.html` bằng trình duyệt để xem trước, thử cả độ rộng điện thoại (F12 › biểu tượng điện thoại, 375px). Sửa xong tạo pull request; người duyệt kiểm tra trên điện thoại và máy tính trước khi merge.
