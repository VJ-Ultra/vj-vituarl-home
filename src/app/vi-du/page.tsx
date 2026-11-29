import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/config/site";
import { VI_DU, dinhDangPhut, tongPhut } from "@/content/vi-du";

export const metadata: Metadata = {
  title: "Ví dụ kịch bản chạy show",
  description:
    "7 kịch bản mẫu có sẵn trong VJ-Vituarl: tiệc cưới, lễ vu quy, lễ thành hôn, Year End Party, hội nghị, khai trương, lễ tốt nghiệp. Xem giờ từng mục, tải CSV.",
  alternates: { canonical: `${SITE_URL}/vi-du` },
};

export default function ViDuIndex() {
  return (
    <main className="wrap">
      <p className="duong-dan">
        <Link href="/">Trang chủ</Link> › Ví dụ
      </p>
      <h1>Ví dụ: 7 kịch bản chạy show</h1>
      <p className="phu">
        Đây là đúng 7 kịch bản mẫu có sẵn trong app (<strong>File › Project mới từ mẫu</strong>): mục, thời lượng, mục
        lặp chờ và ghi chú cho MC. Mỗi ví dụ kèm cách dùng tính năng của app cho loại sự kiện đó, bảng giờ theo giờ bắt
        đầu của anh/chị và file CSV để sửa trong Excel.
      </p>
      <ul className="luoi ba">
        {VI_DU.map((v) => (
          <li key={v.slug}>
            <Link href={`/vi-du/${v.slug}`} className="the-link">
              <p className="loai">{v.loai}</p>
              <h3>{v.ten}</h3>
              <p>{v.moTa}</p>
              <p className="so-lieu">
                {v.muc.length} mục · khoảng {dinhDangPhut(tongPhut(v))} · {v.muc.filter((m) => m[2]).length} mục lặp chờ
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="moi-beta">
        <h3>Show của anh/chị không giống mẫu nào?</h3>
        <p>
          Kịch bản đang nằm trong Excel / Google Sheets thì copy cả bảng, dán vào <strong>Kịch bản › Nhập kịch bản</strong>{" "}
          là ra chương trình. Xem{" "}
          <Link href="/huong-dan/kich-ban#nhap-excel">Nhập kịch bản từ Excel</Link>.
        </p>
      </div>
    </main>
  );
}
