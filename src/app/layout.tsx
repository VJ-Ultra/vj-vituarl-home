import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { ChanTrang, ZaloNoi } from "@/components/BanHang";
import { DauTrang } from "@/components/DauTrang";
import { SITE_NAME, SITE_URL } from "@/config/site";
import "./globals.css";

// Font tiếng Việt, tự host khi build (không gọi Google Fonts lúc khách xem trang).
const font = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-chinh",
  display: "swap",
});

const MO_TA =
  "Phần mềm Windows chạy chương trình sự kiện: nhạc, màn LED, karaoke YouTube, kịch bản và đồng hồ cho MC trên điện thoại. Giấy phép không cần Internet. Tải bản miễn phí.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Phần mềm chạy show sự kiện, tiệc cưới – nhạc, màn LED, kịch bản MC | VJ-Vituarl",
    template: "%s | VJ-Vituarl",
  },
  description: MO_TA,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "vi_VN",
    url: "./",
    title: "VJ-Vituarl – Một app thay 5 phần mềm chạy show",
    description:
      "Nhạc, màn LED, karaoke YouTube, kịch bản và màn hình MC chạy chung một đồng hồ. Phần mềm Windows cho tiệc cưới, YEP, hội nghị.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0e0f13",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={font.variable}>
      <body>
        <DauTrang />
        {children}
        <ChanTrang />
        <ZaloNoi />
      </body>
    </html>
  );
}
