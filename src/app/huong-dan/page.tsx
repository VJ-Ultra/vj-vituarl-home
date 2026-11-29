import type { Metadata } from "next";
import Link from "next/link";
import { TimBai } from "@/components/TimBai";
import { BAI, NHOM } from "@/content/huong-dan";
import { SITE_URL } from "@/config/site";
import { chuan } from "@/lib/chuan";

export const metadata: Metadata = {
  title: "Hướng dẫn sử dụng",
  description:
    "Hướng dẫn chi tiết VJ-Vituarl: cài đặt, giấy phép, dựng kịch bản, âm thanh, màn chiếu, trang MC trên điện thoại, lời chúc, karaoke, bốc thăm, Stream Deck, xử lý sự cố.",
  alternates: { canonical: `${SITE_URL}/huong-dan` },
};

export default function HuongDan() {
  const bai = BAI.map((b) => ({
    slug: b.slug,
    nhom: b.nhom,
    tieuDe: b.tieuDe,
    moTa: b.moTa,
    tim: chuan([b.tieuDe, b.moTa, b.tuKhoa ?? "", ...b.phan.map((p) => p.tieuDe)].join(" ")),
  }));
  return (
    <main className="wrap">
      <p className="duong-dan">
        <Link href="/">Trang chủ</Link> › Hướng dẫn
      </p>
      <h1>Hướng dẫn sử dụng</h1>
      <p className="phu">
        Mới dùng lần đầu? Đọc <Link href="/huong-dan/cai-dat">Cài đặt</Link> rồi{" "}
        <Link href="/huong-dan/show-dau-tien">Dựng show đầu tiên trong 15 phút</Link>. Cần kịch bản có sẵn? Xem{" "}
        <Link href="/vi-du">7 kịch bản mẫu</Link>.
      </p>
      <TimBai bai={bai} nhom={NHOM} />
    </main>
  );
}
