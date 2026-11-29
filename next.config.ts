import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trang tĩnh: `next build` xuất ra thư mục `out/` – đưa lên Cloudflare (Pages hoặc Workers static assets).
  output: "export",
  // Xuất tĩnh không có máy chủ tối ưu ảnh: ảnh trong public/media đã được nén sẵn.
  images: { unoptimized: true },
  // Trang tĩnh thuần, không có máy chủ: không cần Cache Components (và nó không cho khai báo force-static mà output: "export" yêu cầu cho sitemap).
  cacheComponents: false,
};

export default nextConfig;
