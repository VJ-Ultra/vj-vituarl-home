import type { Metadata } from "next";
import Link from "next/link";
import { NutLienHe } from "@/components/NutLienHe";
import { RELEASES_URL, SITE_URL } from "@/config/site";
import { docBanMoi, ngayVN } from "@/lib/ban-moi";
import { PhienBan } from "@/components/PhienBan";

export const metadata: Metadata = {
  title: "Tải VJ-Vituarl cho Windows",
  description:
    "Tải bản cài VJ-Vituarl miễn phí cho Windows 10/11 64-bit. Cấu hình cần có, các bước cài đặt, kiểm tra mã SHA-256 và ghi chú phiên bản.",
  alternates: { canonical: `${SITE_URL}/tai-ve` },
};

export default async function TaiVe() {
  const ban = await docBanMoi();
  // Ghi chú phát hành: bỏ đoạn "Yêu cầu…" vì trang đã có mục riêng.
  const ghiChu = ban?.notes
    .split(/\n\s*\n/)
    .filter((d) => d.trim() && !d.startsWith("Yêu cầu"))
    .map((d) => d.split("\n"));

  return (
    <main className="wrap">
      <p className="duong-dan">
        <Link href="/">Trang chủ</Link> › Tải về
      </p>
      <h1>Tải VJ-Vituarl cho Windows</h1>
      <p className="phu">
        Bản miễn phí dùng không giới hạn thời gian. Cùng một bộ cài cho Free, Pro và Studio: mua giấy phép thì chỉ cần
        kích hoạt, không cài lại.
      </p>

      <div className="hop-tai">
        <div>
          <p className="loai">Bản mới nhất</p>
          <h2>VJ-Vituarl{ban ? ` ${ban.version}` : ""}</h2>
          <p className="ghi-chu">
            {ban?.release_date && <>Phát hành {ngayVN(ban.release_date)} · </>}Windows 10/11 64-bit
          </p>
        </div>
        <p className="cta">
          <a className="btn may-tinh" href={ban?.url ?? RELEASES_URL}>
            Tải bộ cài (.exe) <PhienBan version={ban?.version ?? null} />
          </a>
          <NutLienHe className="btn dien-thoai">Nhắn Zalo nhận link tải</NutLienHe>
          <a className="btn ghost" href={RELEASES_URL}>
            Tất cả phiên bản
          </a>
        </p>
      </div>
      <p className="ghi-chu dien-thoai">
        Đang xem trên điện thoại: app chạy trên máy tính Windows. Nhắn Zalo để nhận link, mở trên máy tính.
      </p>

      <div className="hai-cot">
        <section>
          <h2>Máy cần có</h2>
          <ul>
            <li>Windows 10 hoặc 11, bản 64-bit.</li>
            <li>Màn hình phụ / máy chiếu / màn LED qua HDMI để chiếu hình.</li>
            <li>Edge (có sẵn) hoặc Chrome để phát video và YouTube.</li>
            <li>Vài GB ổ đĩa trống cho file đệm âm thanh.</li>
            <li>Wi-Fi / LAN nếu MC, khách mời dùng điện thoại.</li>
          </ul>
        </section>
        <section>
          <h2>Cài trong 1 phút</h2>
          <ol>
            <li>Mở file vừa tải.</li>
            <li>
              Windows báo <em>«Windows protected your PC»</em>: bấm <strong>More info › Run anyway</strong> (bản cài chưa
              có chữ ký số, bên em đang làm).
            </li>
            <li>Chọn cài cho mọi người dùng hoặc chỉ tài khoản này, tick shortcut Desktop nếu muốn.</li>
            <li>Nên tick tuỳ chọn mở web MC qua tường lửa để điện thoại MC vào được.</li>
          </ol>
          <p>
            Tiếp theo: <Link href="/huong-dan/show-dau-tien">Dựng show đầu tiên trong 15 phút</Link>.
          </p>
        </section>
      </div>

      {ban && ghiChu && ghiChu.length > 0 && (
        <section>
          <h2>Có gì trong bản {ban.version}</h2>
          <div className="ghi-chu-ban">
            {ghiChu.map((doan, i) =>
              doan.every((d) => d.startsWith("- ")) ? (
                <ul key={i}>
                  {doan.map((d) => (
                    <li key={d}>{d.slice(2)}</li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{doan.join(" ")}</p>
              ),
            )}
          </div>
        </section>
      )}

      {ban?.sha256 && (
        <section>
          <h2>Kiểm tra file tải về</h2>
          <p>
            Muốn chắc file không bị sửa đổi: mở PowerShell ở thư mục chứa file, chạy lệnh dưới đây rồi so kết quả với mã
            SHA-256 của bản {ban.version}.
          </p>
          <pre>
            <code>Get-FileHash .\VJ-Vituarl-Setup-{ban.version}.exe</code>
          </pre>
          <p className="ma-hash">
            <code>{ban.sha256.toUpperCase()}</code>
          </p>
        </section>
      )}

      <section>
        <h2>Cập nhật và gỡ cài</h2>
        <ul>
          <li>Bản mới: tải bộ cài mới, cài đè lên. Project, cài đặt, giấy phép được giữ nguyên.</li>
          <li>Đóng app trước khi cài; bộ cài không tự tắt app vì có thể đang chạy show.</li>
          <li>
            Gỡ cài ở Settings › Apps. Dữ liệu trong <code>%APPDATA%\VJ-Vituarl</code> không bị xoá.
          </li>
        </ul>
      </section>
    </main>
  );
}
