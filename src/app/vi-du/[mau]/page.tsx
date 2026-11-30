import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LichTrinh } from "@/components/LichTrinh";
import { NutLienHe } from "@/components/NutLienHe";
import { SITE_URL } from "@/config/site";
import { banTai } from "@/lib/ban-moi";
import { PhienBan } from "@/components/PhienBan";
import { BAI } from "@/content/huong-dan";
import { VI_DU, dinhDangPhut, timViDu, tongPhut } from "@/content/vi-du";

export const dynamicParams = false;

export function generateStaticParams() {
  return VI_DU.map((v) => ({ mau: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/vi-du/[mau]">): Promise<Metadata> {
  const v = timViDu((await params).mau);
  if (!v) return {};
  const url = `${SITE_URL}/vi-du/${v.slug}`;
  return {
    title: `Kịch bản ${v.ten} – ví dụ chạy show`,
    description: `Kịch bản ${v.ten.toLowerCase()} ${v.muc.length} mục, khoảng ${dinhDangPhut(tongPhut(v))}: ${v.moTa}`,
    alternates: { canonical: url },
    openGraph: { type: "article", title: `Kịch bản ${v.ten}`, description: v.moTa, url },
  };
}

export default async function ViDuChiTiet({ params }: PageProps<"/vi-du/[mau]">) {
  const v = timViDu((await params).mau);
  if (!v) notFound();
  const khac = VI_DU.filter((x) => x.slug !== v.slug);
  const tai = await banTai();
  const tenBai = (slug?: string) => BAI.find((b) => b.slug === slug)?.tieuDe;

  return (
    <main className="wrap">
      <p className="duong-dan">
        <Link href="/">Trang chủ</Link> › <Link href="/vi-du">Ví dụ</Link> › {v.ten}
      </p>
      <p className="loai">{v.loai}</p>
      <h1>Kịch bản {v.ten}</h1>
      <p className="phu">{v.moTa}</p>
      <ul className="the-so">
        <li>
          <strong>{v.muc.length}</strong> mục
        </li>
        <li>
          <strong>{dinhDangPhut(tongPhut(v))}</strong> theo kế hoạch
        </li>
        <li>
          <strong>{v.muc.filter((m) => m[2]).length}</strong> mục lặp chờ
        </li>
        <li>
          Gợi ý gói: <strong>{v.goi}</strong>
        </li>
      </ul>

      <h2>Kịch bản và giờ từng mục</h2>
      <LichTrinh ten={v.ten} muc={v.muc} />

      <h2>Dùng app thế nào cho show này</h2>
      <ul className="luoi ba">
        {v.goiY.map((g) => (
          <li key={g.tieuDe}>
            <h3>{g.tieuDe}</h3>
            <p>{g.noiDung}</p>
            {g.bai && (
              <p>
                <Link href={`/huong-dan/${g.bai}`}>Hướng dẫn: {tenBai(g.bai)} →</Link>
              </p>
            )}
          </li>
        ))}
      </ul>

      <h2>Dựng show này trong app</h2>
      <ol className="cac-buoc">
        <li>
          <a href={tai.url}>Tải và cài</a> bản miễn phí (Windows 10/11).
        </li>
        <li>
          <strong>File › Project mới từ mẫu › {v.ten}</strong>.
        </li>
        <li>Import nhạc, ảnh; kéo thả vào track dưới từng mục. Sửa ghi chú MC cho đúng tên người, tên công ty.</li>
        <li>Bật màn chiếu, chia sẻ kịch bản cho MC bằng QR, bấm Kiểm tra trước show.</li>
        <li>
          Space để phát, N để chuyển mục. Chi tiết: <Link href="/huong-dan/show-dau-tien">Dựng show đầu tiên</Link>.
        </li>
      </ol>
      <p className="cta">
        <a className="btn" href={tai.url}>
          Tải bản miễn phí <PhienBan version={tai.version} />
        </a>
        <NutLienHe className="btn ghost">Đặt demo 10 phút qua Zalo</NutLienHe>
      </p>

      <h2>Ví dụ khác</h2>
      <ul className="ds-khac">
        {khac.map((x) => (
          <li key={x.slug}>
            <Link href={`/vi-du/${x.slug}`}>{x.ten}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
