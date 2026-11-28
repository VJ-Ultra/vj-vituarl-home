import { Anh } from "./Anh";
import { NutLienHe } from "./NutLienHe";

export function VanDe() {
  const muc = [
    ["Mở 4–5 phần mềm cùng lúc", "Nhạc một nơi, hình một nơi, YouTube một nơi – chuyển qua lại giữa show."],
    ["Kịch bản giấy", "Ướt, thất lạc, mỗi người một bản khác nhau khi kịch bản đổi phút chót."],
    ["MC phải ra hiệu tay", "Không biết mục này còn bao lâu, đã quá giờ chưa, mục tiếp theo là gì."],
    ["Sợ sự cố giữa show", "Rút nhầm dây âm thanh, máy treo, hội trường mất mạng."],
  ];
  return (
    <section className="wrap">
      <h2>Chạy show hôm nay đang vất vả ở đâu?</h2>
      <ul className="luoi bon">
        {muc.map(([t, m]) => (
          <li key={t}>
            <h3>{t}</h3>
            <p>{m}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ThongDiep() {
  return (
    <section className="wrap">
      <article className="khoi">
        <div>
          <h2>Một app thay 5 phần mềm</h2>
          <p>
            Nhạc, ảnh, chữ xếp trên timeline nhiều track. Chương trình chia theo <strong>mục</strong> đúng như kịch bản
            sự kiện; mục chờ thì lặp nhạc, bấm một phím là sang mục mới, nhạc không giật. Video MP4 và YouTube gắn theo
            từng mục, tới mục là tự phát toàn màn hình.
          </p>
          <p>
            Có sẵn <strong>7 kịch bản mẫu</strong>: tiệc cưới, lễ vu quy, lễ thành hôn, YEP, hội nghị, khai trương, tốt
            nghiệp. Kịch bản đang có trong Excel / Google Sheets thì dán vào là ra chương trình.
          </p>
        </div>
        <Anh
          src="/media/app-tong-quan.jpg"
          alt="Màn hình VJ-Vituarl với mẫu kịch bản Tiệc cưới: timeline nhạc và hình, thanh chương trình, pad âm thanh"
          width={1461}
          height={1145}
          chuThich="Mẫu «Tiệc cưới» trên timeline: mỗi mục có nhạc, ảnh, ghi chú cho MC."
        />
      </article>

      <article className="khoi dao">
        <div>
          <h2>MC luôn biết còn bao nhiêu giây</h2>
          <p>
            MC quét mã QR một lần là xem trên điện thoại: mục đang diễn ra, đồng hồ đếm ngược (vàng khi còn dưới 30
            giây, đỏ khi quá giờ), ghi chú chữ lớn, mục tiếp theo và toàn bộ kịch bản.
          </p>
          <p>
            <strong>Đạo diễn</strong> điều khiển show từ điện thoại. <strong>Màn hình sân khấu</strong> cho TV dưới
            chân sân khấu. MC và đạo diễn <strong>nhắn tin hai chiều</strong>, hiện to trên màn hình người nhận.
          </p>
          <p className="ghi-chu">Điện thoại cần dùng chung Wi-Fi với máy chạy app.</p>
        </div>
        <Anh
          src="/media/dien-thoai-mc.jpg"
          alt="Trang MC trên điện thoại: mục đang diễn ra, đồng hồ đếm ngược, giờ kết thúc dự kiến, ghi chú cho MC"
          width={416}
          height={861}
          kieu="khung-dt"
          chuThich="Trang MC trên điện thoại – mục đang diễn ra, còn bao nhiêu phút, ghi chú, mục tiếp theo."
        />
      </article>

      <article className="khoi">
        <div>
          <h2>Show đúng giờ, có báo cáo cho khách</h2>
          <p>
            Thanh chương trình luôn hiện <strong>«Kết thúc ≈ HH:MM»</strong> và trễ/sớm bao nhiêu phút so với kế hoạch.
            Đồng hồ đếm ngược lớn lên màn chiếu khi cần.
          </p>
          <p>
            Kết thúc show, xuất <strong>báo cáo sau show</strong>: kế hoạch so với thực tế từng mục, in được hoặc mở
            bằng Excel – gửi khách nghiệm thu.
          </p>
        </div>
        <Anh
          src="/media/bao-cao-sau-show.jpg"
          alt="Báo cáo sau show: bảng kế hoạch so với thực tế từng mục, các mục quá giờ tô đỏ"
          width={1100}
          height={580}
          chuThich="Báo cáo sau show do app xuất ra (dữ liệu minh hoạ)."
        />
      </article>

      <article className="khoi dao">
        <div>
          <h2>Không cần Internet, không khoá giữa show</h2>
          <p>
            Giấy phép kiểm tra ngay trên máy, không cần mạng, không kiểm tra định kỳ. Giấy phép chỉ được xem lúc mở
            app, nên không bao giờ bị khoá khi đang chạy show.
          </p>
          <p>Nhạc, hình, kịch bản chạy không cần Internet. Chỉ YouTube / karaoke YouTube mới cần mạng.</p>
        </div>
        <Anh
          src="/media/kiem-tra-truoc-show.jpg"
          alt="Hộp thoại Kiểm tra trước show: file media, thiết bị âm thanh, màn trình chiếu, kịch bản, web MC, chống ngủ máy"
          width={468}
          height={596}
          kieu="doc"
          chuThich={
            <>
              Trước giờ diễn, một nút <em>Kiểm tra</em> rà file, âm thanh, màn chiếu, mạng.
            </>
          }
        />
      </article>
    </section>
  );
}

export function DanhChoAi() {
  const muc = [
    {
      t: "Nhà hàng tiệc cưới",
      m: "Mẫu kịch bản cưới dùng lại mỗi tối, tường lời chúc qua QR, chữ «Lễ cưới» trên màn LED. Nút Kiểm tra trước show giúp nhân viên không chuyên.",
      g: "Gợi ý: Studio",
    },
    { t: "YEP, hội nghị", m: "Dán kịch bản từ Excel, bốc thăm may mắn, bình chọn khán giả qua QR, báo cáo sau show cho khách hàng.", g: "Gợi ý: Pro hoặc Studio" },
    { t: "Operator âm thanh, màn LED", m: "Pad hiệu ứng F1–F12, tắt dần toàn bộ âm thanh bằng một phím, chống vỡ tiếng, tự chuyển sound card khi bị rút.", g: "Gợi ý: Pro" },
    { t: "MC, đạo diễn", m: "Kịch bản và đồng hồ trên điện thoại, màn hình sân khấu, nhắn tin hai chiều, biết trước giờ kết thúc.", g: "Đi cùng máy chạy app" },
  ];
  return (
    <section className="wrap">
      <h2>Dành cho ai</h2>
      <ul className="luoi bon">
        {muc.map((x) => (
          <li key={x.t}>
            <h3>{x.t}</h3>
            <p>{x.m}</p>
            <p className="goi">{x.g}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const NHOM_TINH_NANG: [string, string[]][] = [
  ["Chương trình & kịch bản", ["Timeline nhiều track: nhạc, ảnh, chữ", "Chia mục, lặp chờ, chuyển mục bằng một phím", "7 kịch bản mẫu Việt Nam", "Dán kịch bản từ Excel / Google Sheets / CSV, in kịch bản", "Dự báo giờ kết thúc, đồng hồ đếm ngược trên màn chiếu", "Báo cáo sau show (in được, mở bằng Excel)", "Hoàn tác (Ctrl+Z)"]],
  ["Âm thanh", ["Pad hiệu ứng F1–F12, tự hạ nhạc nền khi phát", "Tắt dần toàn bộ âm thanh bằng một phím", "Chống vỡ tiếng, tự cân bằng âm lượng các bài", "Nhạc nền tự rải khít thời lượng mục", "Nghe thử bằng tai nghe riêng", "Tự chuyển sound card khi bị rút, phát tiếp đúng chỗ"]],
  ["Hình & màn LED", ["Xuất toàn màn hình ra máy chiếu / màn LED", "Video MP4 và YouTube theo từng mục", "Lower-third (tên, chức danh), chữ chạy", "Slide lời bài hát"]],
  ["MC, đạo diễn, sân khấu", ["Trang MC trên điện thoại (quét QR)", "Đạo diễn điều khiển từ điện thoại", "Màn hình sân khấu cho TV chân sân khấu", "Nhắn tin MC ↔ đạo diễn"]],
  ["Tương tác khách mời", ["Tường lời chúc (khách gửi qua QR)", "Karaoke khách đăng ký bài qua QR", "Bình chọn khán giả qua QR", "Bốc thăm may mắn từ danh sách tên / dải số"]],
  ["Vận hành & điều khiển", ["Tự lưu, khôi phục sau crash / mất điện", "Kiểm tra trước show", "Đóng gói show ra USB sang máy khác", "Phím tắt tuỳ chỉnh", "Stream Deck / Companion (HTTP, OSC)", "Máy dự phòng nóng (gói Studio)"]],
];

export function TinhNang() {
  return (
    <section id="tinh-nang" className="wrap">
      <h2>Tất cả tính năng</h2>
      <div className="luoi ba">
        {NHOM_TINH_NANG.map(([nhom, ds]) => (
          <div key={nhom}>
            <h3>{nhom}</h3>
            <ul>
              {ds.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Anh
        src="/media/lower-third.jpg"
        alt="Màn chiếu hiện ảnh nền và tên người phát biểu ở góc dưới (lower-third)"
        width={876}
        height={494}
        chuThich="Lower-third: tên và chức danh người phát biểu hiện lên màn chiếu bằng một nút."
      />
    </section>
  );
}

export function YenTam() {
  const muc = [
    ["Tự lưu, khôi phục", "App ghi bản tự lưu vài giây một lần. Tắt đột ngột hay mất điện, mở lại là về đúng project, đúng mục."],
    ["Rút dây vẫn chạy", "Sound card bị rút hoặc lỗi, app tự chuyển sang thiết bị khác và phát tiếp đúng vị trí, kèm cảnh báo đỏ."],
    ["Kiểm tra trước show", "Một nút kiểm tra file media, thiết bị âm thanh, màn chiếu, link YouTube, Internet, web MC."],
    ["Máy dự phòng nóng", "Gói Studio: máy chính mất tín hiệu 2 giây, máy dự phòng cùng mạng LAN tự tiếp quản và phát tiếp."],
    ["Giấy phép không cần mạng", "Không kiểm tra định kỳ, không khoá giữa show. Hết hạn cập nhật app vẫn chạy bản đang dùng."],
    ["Thử trước, mua sau", "Bản miễn phí dùng mãi để chạy thử show thật. Dùng thử Pro 14 ngày, không logo mờ."],
  ];
  return (
    <section className="wrap">
      <h2>Vì sao yên tâm khi chạy show</h2>
      <ul className="luoi ba">
        {muc.map(([t, m]) => (
          <li key={t}>
            <h3>{t}</h3>
            <p>{m}</p>
          </li>
        ))}
      </ul>
      <div className="moi-beta">
        <h3>Mùa YEP này: bên em tìm 5 operator dùng thử</h3>
        <p>
          Anh/chị chạy show thường xuyên trên Windows? Dùng VJ-Vituarl bản Pro miễn phí trong chương trình, đổi lại góp ý
          sau mỗi show.
        </p>
        <NutLienHe>Đăng ký qua Zalo</NutLienHe>
      </div>
    </section>
  );
}
