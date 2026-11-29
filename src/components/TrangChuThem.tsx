import Link from "next/link";
import { VI_DU, dinhDangPhut, tongPhut } from "@/content/vi-du";

/** Trang chủ: 7 kịch bản mẫu, dẫn sang trang Ví dụ. */
export function ViDuNoiBat() {
  return (
    <section id="vi-du" className="wrap">
      <h2>Có sẵn kịch bản cho show của anh/chị</h2>
      <p className="phu">
        7 kịch bản mẫu có sẵn trong app, đủ mục, thời lượng và ghi chú cho MC. Bấm vào để xem kịch bản, giờ từng mục và
        cách dùng app cho loại sự kiện đó.
      </p>
      <ul className="luoi bon">
        {VI_DU.map((v) => (
          <li key={v.slug}>
            <Link href={`/vi-du/${v.slug}`} className="the-link">
              <h3>{v.ten}</h3>
              <p>{v.moTa}</p>
              <p className="so-lieu">
                {v.muc.length} mục · khoảng {dinhDangPhut(tongPhut(v))}
              </p>
            </Link>
          </li>
        ))}
        <li className="the-them">
          <Link href="/huong-dan/kich-ban#nhap-excel" className="the-link">
            <h3>Kịch bản riêng?</h3>
            <p>Copy bảng kịch bản từ Excel / Google Sheets, dán vào app là ra chương trình.</p>
            <p className="so-lieu">Xem cách nhập →</p>
          </Link>
        </li>
      </ul>
    </section>
  );
}

const HOC: [string, string, string][] = [
  ["/huong-dan/show-dau-tien", "Dựng show đầu tiên trong 15 phút", "Từ kịch bản mẫu tới lúc bấm Phát."],
  ["/huong-dan/mc-dao-dien", "Điện thoại cho MC và đạo diễn", "Quét QR, xem kịch bản, điều khiển, nhắn tin."],
  ["/huong-dan/tuong-tac-khach", "Lời chúc, karaoke, bốc thăm", "Khách quét QR tham gia, operator duyệt."],
  ["/huong-dan/van-hanh-show", "Trước, trong và sau show", "Danh sách việc cần làm và báo cáo cho khách."],
];

/** Trang chủ: lối vào Hướng dẫn sử dụng. */
export function HocNhanh() {
  return (
    <section className="wrap">
      <h2>Học dùng trong một buổi tối</h2>
      <ul className="luoi bon">
        {HOC.map(([href, t, m]) => (
          <li key={href}>
            <Link href={href} className="the-link">
              <h3>{t}</h3>
              <p>{m}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="cta">
        <Link className="btn ghost" href="/huong-dan">
          Xem toàn bộ hướng dẫn
        </Link>
      </p>
    </section>
  );
}
