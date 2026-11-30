import Link from "next/link";
import type { ReactNode } from "react";
import { GIA, LIEN_HE, formatVnd } from "@/config/site";
import { banTai } from "@/lib/ban-moi";
import { PhienBan } from "./PhienBan";
import { NutLienHe, daCoLienHe } from "./NutLienHe";

const DONG: [string, string, string, string][] = [
  ["Dành cho", "Dùng thử, nhà thờ, sinh viên", "Operator, người chạy show", "Công ty sự kiện, nhà hàng"],
  ["Số máy", "–", "1 máy", "2 máy (chính + dự phòng)"],
  ["Cập nhật bản mới", "Có", "12 tháng", "12 tháng"],
  ["Timeline, kịch bản, 7 mẫu", "✓", "✓", "✓"],
  ["Logo mờ trên màn chiếu", "Có", "Không", "Không"],
  ["Điện thoại MC / đạo diễn / sân khấu", "1 thiết bị", "Không giới hạn", "Không giới hạn"],
  ["Báo cáo sau show", "–", "✓", "✓"],
  ["Pad âm thanh", "F1–F2", "F1–F12", "F1–F12"],
  ["Karaoke khách", "Tối đa 5 bài chờ", "Không giới hạn", "Không giới hạn"],
  ["Tường lời chúc", "Hiện 10 lời gần nhất", "Tất cả", "Tất cả"],
  ["Bình chọn", "30 phiếu / vòng", "Không giới hạn", "Không giới hạn"],
  ["Máy dự phòng nóng", "–", "–", "✓"],
];

export async function BangGia() {
  const tai = await banTai();
  return (
    <section id="bang-gia" className="wrap">
      <h2>
        Bảng giá <span className="nhan">giá mở bán</span>
      </h2>
      <div className="bang-cuon">
        <table className="so-sanh">
          <thead>
            <tr>
              <th />
              <th>Free</th>
              <th className="noi-bat">Pro</th>
              <th>Studio</th>
            </tr>
          </thead>
          <tbody>
            <tr className="gia">
              <th>Giá</th>
              <td>{formatVnd(0)}</td>
              <td className="noi-bat">{formatVnd(GIA.pro)}</td>
              <td>{formatVnd(GIA.studio)}</td>
            </tr>
            {DONG.map(([ten, free, pro, studio]) => (
              <tr key={ten}>
                <th>{ten}</th>
                <td>{free}</td>
                <td className="noi-bat">{pro}</td>
                <td>{studio}</td>
              </tr>
            ))}
            <tr className="hanh-dong">
              <th />
              <td>
                <a className="btn ghost may-tinh" href={tai.url}>
                  Tải miễn phí <PhienBan version={tai.version} />
                </a>
                <NutLienHe className="btn ghost dien-thoai">Nhận link tải</NutLienHe>
              </td>
              <td className="noi-bat">
                <NutLienHe>Mua / dùng thử</NutLienHe>
              </td>
              <td>
                <NutLienHe className="btn ghost">Nhận báo giá</NutLienHe>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="ve">
        <strong>Vé theo sự kiện: {formatVnd(GIA.ve3Ngay)}</strong> – dùng đủ tính năng Pro trong 3 ngày, hợp với người
        chạy show lẻ.
      </p>

      <div id="dung-thu" className="cach-mua">
        <div>
          <h3>Dùng thử Pro 14 ngày – miễn phí</h3>
          <ol>
            <li>Tải và cài bản miễn phí.</li>
            <li>
              Trong app chọn <strong>Trợ giúp › Giấy phép…</strong>, copy <strong>mã máy</strong>.
            </li>
            <li>Gửi mã máy qua Zalo, bên em gửi lại khoá dùng thử.</li>
          </ol>
          <NutLienHe>Gửi mã máy qua Zalo</NutLienHe>
        </div>
        <div>
          <h3>Mua như thế nào</h3>
          <ol>
            <li>Nhắn Zalo chọn gói, gửi mã máy (Studio: 2 mã máy).</li>
            <li>Chuyển khoản theo thông tin bên em gửi.</li>
            <li>
              Nhận khoá giấy phép, mở <strong>Trợ giúp › Giấy phép…</strong> để kích hoạt.
            </li>
          </ol>
          <p className="ghi-chu">
            Cần hoá đơn VAT, mua nhiều máy, giá cho nhà thờ / trường học: nhắn Zalo để được tư vấn.
          </p>
        </div>
      </div>
    </section>
  );
}

const HOI_DAP: [string, ReactNode][] = [
  ["Máy tính cần cấu hình thế nào?", "Windows 10 hoặc 11 bản 64-bit. Cần màn hình phụ / máy chiếu / màn LED nối qua HDMI để xuất hình. Video và YouTube phát qua trình duyệt Edge hoặc Chrome có sẵn trên máy."],
  ["Windows báo «Windows protected your PC» khi cài?", <>Bấm <strong>More info</strong> rồi <strong>Run anyway</strong>. Cảnh báo này xuất hiện vì bản cài chưa có chữ ký số, bên em đang làm. Chỉ tải bản cài từ trang này hoặc link bên em gửi.</>],
  ["Có cần Internet không?", "Giấy phép, nhạc, hình, kịch bản đều chạy không cần Internet. YouTube và karaoke YouTube thì cần mạng. Có thể đăng nhập YouTube Premium trong app để không bị quảng cáo."],
  ["Điện thoại MC không vào được trang?", <>Điện thoại phải dùng chung Wi-Fi với máy chạy app. Wi-Fi mới ở hội trường thường bị Windows xếp là mạng <em>Public</em>; đổi sang <strong>Private</strong> (Settings › Network › chọn mạng › Private) và cho phép VJ-Vituarl qua tường lửa.</>],
  ["Đổi máy tính hoặc cài lại Windows thì sao?", "Giấy phép gắn với máy. Nhắn Zalo gửi mã máy mới, bên em cấp lại khoá. Đổi tên máy thì không ảnh hưởng."],
  ["Hết 12 tháng cập nhật thì sao?", "App vẫn chạy bình thường với bản đang dùng, không bị khoá. Chỉ các bản phát hành sau ngày hết hạn mới cần gia hạn."],
  ["Dữ liệu show của tôi lưu ở đâu?", <>Trên chính máy của anh/chị, trong thư mục <code>%APPDATA%\VJ-Vituarl</code>. Gỡ cài đặt không xoá thư mục này; cài bản mới đè lên vẫn giữ project và giấy phép.</>],
  ["Bản miễn phí khác gì bản Pro?", <>Bản miễn phí có logo mờ trên màn chiếu, 1 điện thoại MC, chưa xuất báo cáo sau show, và giới hạn pad, karaoke khách, lời chúc, bình chọn. Xem <a href="#bang-gia">bảng so sánh</a>.</>],
];

export function HoiDap() {
  return (
    <section id="hoi-dap" className="wrap">
      <h2>Hỏi đáp</h2>
      {HOI_DAP.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}

export function LienHe() {
  return (
    <section id="lien-he" className="wrap lien-he">
      <h2>Liên hệ</h2>
      <p>
        Hỏi giá, xin dùng thử, đặt demo 10 phút qua Zalo video: bên em mở mẫu tiệc cưới, cho MC quét QR, chuyển mục bằng
        một phím và xuất báo cáo sau show để anh/chị xem.
      </p>
      {/* Chỉ hiện kênh đã cấu hình (src/config/site.ts hoặc biến môi trường). */}
      <p className="kenh">
        {LIEN_HE.zalo && <NutLienHe kenh="zalo">Nhắn Zalo {LIEN_HE.zalo}</NutLienHe>}
        {LIEN_HE.dienThoai && (
          <NutLienHe kenh="dien-thoai" className="btn ghost">
            Gọi {LIEN_HE.dienThoai}
          </NutLienHe>
        )}
        {LIEN_HE.email && (
          <NutLienHe kenh="email" className="btn ghost">
            {LIEN_HE.email}
          </NutLienHe>
        )}
      </p>
      {!daCoLienHe() && <p className="ghi-chu">Số Zalo / điện thoại / email đang được cập nhật.</p>}
    </section>
  );
}

export async function ChanTrang() {
  const tai = await banTai();
  return (
    <footer className="wrap chan-trang">
      <nav className="chan-menu" aria-label="Liên kết cuối trang">
        <div>
          <strong>Sản phẩm</strong>
          <Link href="/#tinh-nang">Tính năng</Link>
          <Link href="/#bang-gia">Bảng giá</Link>
          <Link href="/tai-ve">Tải về</Link>
        </div>
        <div>
          <strong>Học cách dùng</strong>
          <Link href="/huong-dan/show-dau-tien">Dựng show đầu tiên</Link>
          <Link href="/huong-dan">Hướng dẫn sử dụng</Link>
          <Link href="/vi-du">Kịch bản mẫu</Link>
        </div>
        <div>
          <strong>Hỗ trợ</strong>
          <Link href="/tra-cuu-license">Tra cứu license</Link>
          <Link href="/huong-dan/xu-ly-su-co">Xử lý sự cố</Link>
          <Link href="/#hoi-dap">Hỏi đáp</Link>
          <Link href="/#lien-he">Liên hệ</Link>
        </div>
      </nav>
      <p>
        © VJ-Vituarl · <a href={tai.url}>Tải bản mới nhất{tai.version ? ` (v${tai.version})` : ""}</a>
      </p>
      <p className="ghi-chu">
        Người tổ chức sự kiện chịu trách nhiệm bản quyền âm nhạc khi biểu diễn công cộng và tuân thủ điều khoản sử dụng
        của YouTube.
      </p>
    </footer>
  );
}

export function ZaloNoi() {
  return (
    <NutLienHe className="zalo-noi" ariaLabel="Nhắn Zalo">
      Zalo
    </NutLienHe>
  );
}
