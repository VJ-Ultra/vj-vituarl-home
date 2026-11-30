# vj-vituarl-home

Website giới thiệu VJ-Vituarl: thông điệp, video demo, tính năng, bảng giá Free / Pro / Studio, hỏi đáp, liên hệ.

**Next.js 16 (App Router, TypeScript)**, xuất **trang tĩnh** (`output: "export"`) → thư mục `out/`, đưa lên **Cloudflare**. Không cần máy chủ.

## Chạy trên máy

Cần Node.js ≥ 20.9.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # xuất trang tĩnh ra out/
npm run lint
```

## Sửa nội dung

Các trang:

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ: thông điệp, video demo, tính năng, ví dụ, bảng giá, hỏi đáp, liên hệ |
| `/huong-dan` | Hướng dẫn sử dụng: 14 bài theo nhóm, ô tìm kiếm (gõ không dấu vẫn tìm được) |
| `/huong-dan/<bài>` | Từng bài: mục lục bên trái, "Trong bài này", bài trước / bài sau |
| `/vi-du` | 7 kịch bản mẫu có sẵn trong app |
| `/vi-du/<mẫu>` | Kịch bản từng mẫu: nhập giờ bắt đầu → giờ từng mục, tải CSV / sao chép để nhập vào app, gợi ý dùng tính năng |
| `/tai-ve` | Tải về: bản mới nhất, ngày phát hành, SHA-256, ghi chú phiên bản (đọc `latest.json` của repo releases **lúc build**) |

| Muốn sửa | File |
|---|---|
| Zalo / điện thoại / email, giá, tên miền, link tải | `src/config/site.ts` (hoặc biến môi trường, xem dưới) |
| Chữ các phần trên trang chủ | `src/components/` (`Hero.tsx`, `NoiDung.tsx`, `BanHang.tsx`, `TrangChuThem.tsx`) |
| Menu đầu trang / chân trang | `src/components/DauTrang.tsx`, `ChanTrang` trong `BanHang.tsx` |
| Bài hướng dẫn sử dụng | `src/content/huong-dan.tsx` (thêm bài = thêm một phần tử vào `BAI`, trang và sitemap tự có) |
| Kịch bản mẫu (trang Ví dụ) | `src/content/vi-du.ts` – **chép đúng** `crates/app/src/templates.rs` của app; app đổi mẫu thì sửa theo |
| Tiêu đề, mô tả SEO, thẻ chia sẻ | `src/app/layout.tsx` |
| Giao diện | `src/app/globals.css` |
| Ảnh / video | `public/media/` |
| Ảnh xem trước khi chia sẻ link (1200×630) | `src/app/opengraph-image.jpg` |
| Icon | `src/app/icon.png`, `src/app/apple-icon.png` |

Mọi câu mô tả tính năng phải có trong README / code của app. **Không** đưa lên tính năng chưa có (MIDI, video native/NDI, logo công ty trên trang MC), không bịa lời khách khen hay số liệu.

Liên hệ hiện tại (mặc định trong `src/config/site.ts`): Zalo 0969 547 388, email phanhuy121096@gmail.com. Chưa có số gọi điện nên nút Gọi điện không hiện; đặt `NEXT_PUBLIC_PHONE` (hoặc sửa file) là nút tự hiện. Biến môi trường trên Cloudflare ghi đè giá trị mặc định.

## Biến môi trường (đặt trong Cloudflare khi build)

| Biến | Ví dụ | Dùng cho |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://vj-vituarl.vn` | canonical, ảnh chia sẻ, sitemap – **bắt buộc đặt đúng tên miền thật** |
| `NEXT_PUBLIC_ZALO` | `0969 547 388` | nút Nhắn Zalo (bỏ trống thì dùng số trong `site.ts`) |
| `NEXT_PUBLIC_PHONE` | `0901 234 567` | nút Gọi điện |
| `NEXT_PUBLIC_EMAIL` | `ban-hang@...` | nút email (bỏ trống thì dùng email trong `site.ts`) |
| `NODE_VERSION` | `22` | phiên bản Node khi Cloudflare build |

Biến `NEXT_PUBLIC_*` được gắn vào trang lúc build: đổi biến thì phải build lại (Retry deployment).

**Phát hành bản app mới thì build lại website** (Cloudflare › Retry deployment, hoặc đặt Deploy Hook) để trang Tải về hiện phiên bản và SHA-256 mới. Không đọc được `latest.json` lúc build thì trang vẫn có nút tới trang phát hành, build không lỗi.

## Đưa lên Cloudflare

### Cách 1 – Cloudflare Pages (nối Git, khuyên dùng)

1. Cloudflare dashboard › **Workers & Pages** › **Create** › **Pages** › **Connect to Git** › chọn repo `VJ-Ultra/vj-vituarl-home`.
2. Cấu hình build:
   - Framework preset: **Next.js (Static HTML Export)** (hoặc None)
   - Build command: `npm run build`
   - Build output directory: `out`
3. **Environment variables**: đặt các biến ở bảng trên (ít nhất `NEXT_PUBLIC_SITE_URL`, `NODE_VERSION`).
4. **Custom domains**: thêm tên miền, rồi cập nhật `NEXT_PUBLIC_SITE_URL` cho khớp và build lại.

Mỗi lần merge vào nhánh production là Cloudflare tự build và đăng; pull request có link xem trước riêng.

### Cách 2 – Cloudflare Workers (static assets)

```bash
npm run build
npx wrangler deploy      # dùng wrangler.jsonc, đăng thư mục out/
```

`public/_headers` đặt cache dài cho `/_next/static/*` và `/media/*` (áp dụng cho cả hai cách).

## Ảnh / video (`public/media/`)

Tất cả chụp / quay từ **app thật (bản 0.1.0)** với project demo «Tiệc cưới Minh & Lan» dựng bằng đúng mẫu Tiệc cưới của app; ảnh nền, nhạc, tên người là dữ liệu mẫu tự tạo.

| File | Nội dung |
|---|---|
| `demo.mp4` (48 giây, không tiếng) + `demo-poster.jpg` | App + trang MC trên điện thoại đổi mục cùng lúc, lower-third, đồng hồ đếm ngược |
| `app-tong-quan.jpg` | Màn hình chính với mẫu Tiệc cưới |
| `dien-thoai-mc.jpg` | Trang MC trên điện thoại |
| `bao-cao-sau-show.jpg` | Báo cáo sau show (**dữ liệu minh hoạ**) |
| `kiem-tra-truoc-show.jpg` | Hộp thoại Kiểm tra trước show |
| `lower-third.jpg` | Màn chiếu hiện tên người phát biểu |
| `og-image.jpg` | Bản gốc ảnh chia sẻ (đã chép sang `src/app/opengraph-image.jpg`) |

Chưa có: video hướng dẫn có lời thoại (kịch bản ở `docs/go-live/07-kich-ban-video.md` của repo VJ-Vituarl).

## Sửa trang

Tạo pull request → Cloudflare Pages build bản xem trước → kiểm tra trên điện thoại và máy tính → merge.
