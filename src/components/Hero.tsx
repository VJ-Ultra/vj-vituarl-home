import { banTai } from "@/lib/ban-moi";
import { PhienBan } from "./PhienBan";
import { NutLienHe } from "./NutLienHe";

export async function Hero() {
  const tai = await banTai();
  return (
    <section className="wrap hero">
      <h1>Một app thay 5 phần mềm chạy show</h1>
      <p className="phu">
        Nhạc, màn LED, karaoke YouTube, kịch bản chương trình và màn hình cho MC – chạy chung một đồng hồ. Phần mềm
        Windows cho tiệc cưới, YEP, hội nghị.
      </p>

      <p className="cta">
        <a className="btn may-tinh" href={tai.url}>
          Tải bản miễn phí cho Windows <PhienBan version={tai.version} />
        </a>
        <NutLienHe className="btn dien-thoai">Nhắn Zalo nhận link tải</NutLienHe>
        <a className="btn ghost" href="#dung-thu">
          Dùng thử Pro 14 ngày
        </a>
      </p>
      <p className="ghi-chu">
        Windows 10/11 64-bit · Bản miễn phí dùng không giới hạn thời gian.
        <br />
        Nếu Windows hiện cảnh báo <em>«Windows protected your PC»</em>: bấm <strong>More info › Run anyway</strong>. Bản
        cài chưa có chữ ký số, bên em đang làm.
      </p>

      <ul className="diem-nhan">
        <li>
          <strong>MC luôn biết còn bao nhiêu giây</strong> – kịch bản, đồng hồ, ghi chú trên điện thoại
        </li>
        <li>
          <strong>Show đúng giờ, có báo cáo cho khách</strong> – dự báo giờ kết thúc, báo cáo sau show
        </li>
        <li>
          <strong>Không khoá giữa show</strong> – giấy phép kiểm tra không cần Internet
        </li>
      </ul>

      <figure className="anh video">
        <video
          src="/media/demo.mp4"
          poster="/media/demo-poster.jpg"
          width={1280}
          height={768}
          controls
          muted
          playsInline
          loop
          autoPlay
          preload="metadata"
        />
        <figcaption>
          Quay màn hình thật (48 giây): app trên máy tính bên trái, trang MC trên điện thoại bên phải – chuyển mục, hiện
          tên người phát biểu, đồng hồ đếm ngược.
        </figcaption>
      </figure>
    </section>
  );
}
