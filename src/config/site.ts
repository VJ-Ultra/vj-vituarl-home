/**
 * Cấu hình website – chỉ cần sửa file này khi đổi liên hệ, giá, tên miền.
 */

/** Tên miền chính thức (dùng cho canonical, ảnh chia sẻ, sitemap). Đặt NEXT_PUBLIC_SITE_URL khi build trên Cloudflare. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://vj-vituarl-home.phanhuy121096.workers.dev").replace(/\/+$/, "");

export const SITE_NAME = "VJ-Vituarl";

/** Trang GitHub liệt kê mọi bản phát hành (nút «Tất cả phiên bản», và dự phòng khi không đọc được latest.json). */
export const RELEASES_URL = "https://github.com/VJ-Ultra/vj-vituarl-releases/releases/latest";

/** Thông tin bản mới nhất (publish.ps1 cập nhật mỗi lần phát hành). Trang Tải về đọc lúc build. */
export const LATEST_JSON_URL = "https://raw.githubusercontent.com/VJ-Ultra/vj-vituarl-releases/main/latest.json";

/** Worker tra cứu license công khai (repo vj-vituarl-license/web, env tra-cuu) – trang Tra cứu license gọi `${LICENSE_API}/api/tra-cuu`. */
export const LICENSE_API = (
  process.env.NEXT_PUBLIC_LICENSE_API || "https://vj-vituarl-tra-cuu.phanhuy121096.workers.dev"
).replace(/\/+$/, "");

/**
 * Liên hệ bán hàng. Để trống thì các nút cuộn tới mục Liên hệ và trang báo "đang được cập nhật".
 * Có thể đặt bằng biến môi trường khi build: NEXT_PUBLIC_ZALO, NEXT_PUBLIC_PHONE, NEXT_PUBLIC_EMAIL.
 */
export const LIEN_HE = {
  zalo: process.env.NEXT_PUBLIC_ZALO || "0969 547 388",
  dienThoai: process.env.NEXT_PUBLIC_PHONE || "",
  email: process.env.NEXT_PUBLIC_EMAIL || "phanhuy121096@gmail.com",
};

/** Giá mở bán (đ). Đổi ở đây là bảng giá và dữ liệu SEO đổi theo. */
export const GIA = {
  pro: 1_200_000,
  studio: 4_900_000,
  ve3Ngay: 129_000,
};

export const formatVnd = (n: number) => (n === 0 ? "0 đ" : `${n.toLocaleString("vi-VN")} đ`);
