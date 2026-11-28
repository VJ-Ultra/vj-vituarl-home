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

## Ảnh / video cần thay

Các khung viền đứt (`class="anh-cho"`) là chỗ chờ ảnh thật. Thay mỗi khung bằng `<img src="..." alt="..." width="..." height="..." loading="lazy">` (hoặc video):

| Khung | Nội dung |
|---|---|
| Đầu trang | Video demo 60 giây: mẫu Tiệc cưới → MC quét QR → bấm N chuyển mục → karaoke YouTube → báo cáo sau show |
| Một app thay 5 phần mềm | Toàn cảnh app, mẫu Tiệc cưới trên timeline, «Kết thúc ≈ HH:MM» |
| MC luôn biết còn bao nhiêu giây | Tay cầm điện thoại trang MC + TV sân khấu hiện «+0:15» và tin nhắn đạo diễn |
| Show đúng giờ, có báo cáo | Báo cáo sau show, ghi «dữ liệu minh hoạ» |
| Không khoá giữa show | Clip 15 giây: rút USB sound card, nhạc chạy tiếp |
| Tất cả tính năng | Màn LED hiện tường lời chúc + điện thoại khách gửi qua QR |

Thêm **ảnh chia sẻ 1200×630** (`og-image.png`: logo + "Một app thay 5 phần mềm chạy show" + ảnh app), rồi sửa thẻ `og:image` (+ width/height) và đổi `twitter:card` thành `summary_large_image`. Kiểm tra bằng Facebook Sharing Debugger.

Chỉ dùng ảnh chụp app thật, dữ liệu mẫu ("Anh A & Chị B"), nhạc nền có quyền sử dụng.

## Giá

Bảng giá đang hiện **giá mở bán** (Pro 1.200.000 đ, vé 3 ngày 129.000 đ, Studio 4.900.000 đ) theo `docs/go-live/02-bang-gia.md` của repo VJ-Vituarl. Đổi giá: sửa bảng `#bang-gia` và khối `ld+json` ở đầu `index.html`.

## Sửa trang

Mở `index.html` bằng trình duyệt để xem trước, thử cả độ rộng điện thoại (F12 › biểu tượng điện thoại, 375px). Sửa xong tạo pull request; người duyệt kiểm tra trên điện thoại và máy tính trước khi merge.
