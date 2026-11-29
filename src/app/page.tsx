import { BangGia, HoiDap, LienHe } from "@/components/BanHang";
import { Hero } from "@/components/Hero";
import { DanhChoAi, ThongDiep, TinhNang, VanDe, YenTam } from "@/components/NoiDung";
import { HocNhanh, ViDuNoiBat } from "@/components/TrangChuThem";
import { DOWNLOAD_URL, GIA, SITE_NAME, SITE_URL } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  operatingSystem: "Windows 10, Windows 11",
  applicationCategory: "MultimediaApplication",
  inLanguage: "vi",
  url: `${SITE_URL}/`,
  downloadUrl: DOWNLOAD_URL,
  offers: [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "VND" },
    { "@type": "Offer", name: "Pro", price: String(GIA.pro), priceCurrency: "VND" },
    { "@type": "Offer", name: "Studio", price: String(GIA.studio), priceCurrency: "VND" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main>
        <Hero />
        <VanDe />
        <ThongDiep />
        <DanhChoAi />
        <TinhNang />
        <ViDuNoiBat />
        <YenTam />
        <BangGia />
        <HocNhanh />
        <HoiDap />
        <LienHe />
      </main>
    </>
  );
}
