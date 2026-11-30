/**
 * Nội dung trang Hướng dẫn sử dụng.
 *
 * Nguồn: README.md, docs/remote-control.md, docs/phases/*.md và code của repo VJ-Vituarl (bản 0.1.0).
 * Chỉ viết tính năng app ĐANG có. Đổi tên menu / nút trong app thì phải sửa ở đây.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { LuuY, Menu, Meo, NhanGoi, Phim } from "@/components/BaiViet";

export type Phan = { id: string; tieuDe: string; noiDung: ReactNode };

export type Bai = {
  slug: string;
  nhom: string;
  tieuDe: string;
  /** Một câu, dùng cho thẻ bài và mô tả SEO. */
  moTa: string;
  /** Từ khoá thêm cho ô tìm kiếm. */
  tuKhoa?: string;
  phan: Phan[];
};

export const NHOM = ["Bắt đầu", "Dựng chương trình", "Âm thanh & màn chiếu", "MC & khách mời", "Chạy show chuyên nghiệp", "Tra cứu"] as const;

export const BAI: Bai[] = [
  /* ───────────── Bắt đầu ───────────── */
  {
    slug: "cai-dat",
    nhom: "Bắt đầu",
    tieuDe: "Cài đặt và mở app lần đầu",
    moTa: "Cấu hình máy cần có, tải bản cài, vượt cảnh báo SmartScreen, cho phép tường lửa và nơi app lưu dữ liệu.",
    tuKhoa: "windows smartscreen firewall tường lửa cài đặt gỡ cài appdata yêu cầu cấu hình",
    phan: [
      {
        id: "yeu-cau",
        tieuDe: "Máy cần có gì",
        noiDung: (
          <ul>
            <li>Windows 10 hoặc Windows 11, bản 64-bit.</li>
            <li>
              Một màn hình phụ, máy chiếu hoặc màn LED nối qua HDMI để chiếu hình. Chỉ có một màn hình thì vẫn tập được
              bằng <strong>Cửa sổ thử</strong>.
            </li>
            <li>Sound card hoặc cổng tai nghe nối ra mixer / loa.</li>
            <li>
              Microsoft Edge (có sẵn trên Windows) hoặc Chrome, để phát video MP4 và YouTube.
            </li>
            <li>
              Ổ đĩa trống vài GB: lần đầu dùng một bài nhạc, app chuyển nó thành file đệm khoảng 11,5 MB mỗi phút (show 4
              giờ nhạc cần khoảng 2,8 GB).
            </li>
            <li>Wi-Fi hoặc mạng LAN nếu MC, đạo diễn, khách mời dùng điện thoại.</li>
          </ul>
        ),
      },
      {
        id: "cai",
        tieuDe: "Tải và cài",
        noiDung: (
          <>
            <ol>
              <li>
                Tải file <code>VJ-Vituarl-Setup-&lt;phiên bản&gt;.exe</code> ở <Link href="/tai-ve">trang Tải về</Link>.
              </li>
              <li>Mở file. Chọn cài cho mọi người dùng (cần quyền admin) hoặc chỉ cho tài khoản đang dùng.</li>
              <li>
                Tick <strong>tạo shortcut Desktop</strong> nếu muốn. Bộ cài tự liên kết file <code>.vjproj</code> để
                double-click là mở project.
              </li>
              <li>
                Nếu cài bằng admin, nên tick tuỳ chọn <strong>mở web MC qua Windows Firewall</strong> để điện thoại vào
                được trang MC.
              </li>
            </ol>
            <LuuY>
              Windows có thể hiện <em>«Windows protected your PC»</em> vì bản cài chưa có chữ ký số. Bấm{" "}
              <strong>More info</strong> rồi <strong>Run anyway</strong>. Chỉ tải bản cài từ trang chính thức hoặc link
              bên bán gửi.
            </LuuY>
            <p>
              Đang mở app mà chạy bộ cài thì bộ cài yêu cầu đóng app trước. Bộ cài không tự tắt app, vì có thể app đang
              chạy show.
            </p>
          </>
        ),
      },
      {
        id: "mo-lan-dau",
        tieuDe: "Mở app lần đầu",
        noiDung: (
          <>
            <p>
              Project trống hiện thẻ <strong>Bắt đầu nhanh</strong>: chọn một trong 7 kịch bản mẫu để có ngay chương trình
              có sẵn mục, thời lượng và ghi chú cho MC. Xem tiếp{" "}
              <Link href="/huong-dan/show-dau-tien">Dựng show đầu tiên trong 15 phút</Link>.
            </p>
            <p>
              Lần đầu bật trang MC hoặc điều khiển từ xa, Windows Firewall có thể hỏi quyền mạng. Chọn cho phép ở mạng{" "}
              <strong>Private</strong>.
            </p>
          </>
        ),
      },
      {
        id: "du-lieu",
        tieuDe: "App lưu dữ liệu ở đâu",
        noiDung: (
          <>
            <ul>
              <li>
                <strong>Project</strong> (<code>.vjproj</code>): nơi anh/chị chọn khi lưu. Đường dẫn nhạc, ảnh được lưu
                tương đối so với file project.
              </li>
              <li>
                <strong>Cài đặt, giấy phép, thiết bị đã liên kết, lời chúc, hàng chờ karaoke, bản tự lưu</strong>:{" "}
                <code>%APPDATA%\VJ-Vituarl</code>.
              </li>
              <li>
                <strong>File đệm âm thanh</strong>: <code>%LOCALAPPDATA%\VJ-Vituarl\pcm-cache</code>. App tự dọn file
                không dùng quá 30 ngày, giữ tối đa 20 GB.
              </li>
            </ul>
            <p>Gỡ cài đặt không xoá thư mục <code>%APPDATA%\VJ-Vituarl</code>. Cài bản mới đè lên vẫn giữ project và giấy phép.</p>
          </>
        ),
      },
    ],
  },
  {
    slug: "giay-phep",
    nhom: "Bắt đầu",
    tieuDe: "Giấy phép: dùng thử, kích hoạt, đổi máy",
    moTa: "Bản miễn phí khác gì bản Pro, cách lấy mã máy, kích hoạt khoá, dùng thử 14 ngày, vé 3 ngày và khi đổi máy.",
    tuKhoa: "license khoá key mã máy kích hoạt pro studio free miễn phí vé dùng thử vjlic hết hạn",
    phan: [
      {
        id: "free-pro",
        tieuDe: "Bản miễn phí làm được gì",
        noiDung: (
          <>
            <p>
              Bản miễn phí có đầy đủ timeline và kịch bản, dùng không giới hạn thời gian. Khác bản Pro ở các điểm:
            </p>
            <ul>
              <li>Có logo mờ nhỏ trên màn chiếu.</li>
              <li>Trang MC chỉ cho 1 thiết bị (màn hình sân khấu cũng tính là 1 thiết bị).</li>
              <li>Chưa xuất được báo cáo sau show (nhật ký vẫn được ghi, nâng cấp rồi xuất được).</li>
              <li>Pad âm thanh F1–F2; karaoke khách tối đa 5 bài chờ; tường lời chúc xoay vòng 10 lời gần nhất; bình chọn 30 phiếu mỗi vòng.</li>
            </ul>
            <p>
              Máy dự phòng nóng chỉ có ở gói <NhanGoi goi="Studio" />. So sánh đủ ở{" "}
              <Link href="/#bang-gia">bảng giá</Link>.
            </p>
          </>
        ),
      },
      {
        id: "ma-may",
        tieuDe: "Lấy mã máy",
        noiDung: (
          <ol>
            <li>
              Mở <Menu>Trợ giúp › Giấy phép…</Menu> (hoặc bấm chữ <em>Bản miễn phí</em> ở góc phải thanh menu).
            </li>
            <li>
              Copy <strong>mã máy</strong> dạng <code>XXXX-XXXX-XXXX-XXXX</code> và gửi cho bên bán qua Zalo.
            </li>
          </ol>
        ),
      },
      {
        id: "kich-hoat",
        tieuDe: "Kích hoạt khoá",
        noiDung: (
          <>
            <ol>
              <li>
                Bên bán gửi lại khoá bắt đầu bằng <code>VJ1.</code> hoặc file <code>.vjlic</code>.
              </li>
              <li>
                Trong <Menu>Trợ giúp › Giấy phép…</Menu>, dán khoá hoặc mở file <code>.vjlic</code>.
              </li>
              <li>Góc phải thanh menu đổi từ <em>Bản miễn phí</em> sang tên gói.</li>
            </ol>
            <p>
              Giấy phép kiểm tra hoàn toàn trên máy, không cần Internet và không kiểm tra định kỳ. App chỉ xem giấy phép
              lúc mở app và lúc kích hoạt, nên <strong>không bao giờ bị khoá giữa show</strong>, kể cả vé hết hạn đúng lúc
              đang diễn.
            </p>
          </>
        ),
      },
      {
        id: "dung-thu-ve",
        tieuDe: "Dùng thử 14 ngày và vé theo sự kiện",
        noiDung: (
          <ul>
            <li>
              <strong>Dùng thử Pro 14 ngày</strong>: gửi mã máy, bên bán gửi khoá dùng thử. Hết hạn thì app quay về bản
              miễn phí, project giữ nguyên.
            </li>
            <li>
              <strong>Vé 3 ngày</strong>: đủ tính năng Pro trong 3 ngày, hợp với người chạy show lẻ. Kích hoạt giống khoá
              thường.
            </li>
          </ul>
        ),
      },
      {
        id: "doi-may",
        tieuDe: "Đổi máy, cài lại Windows, hết hạn cập nhật",
        noiDung: (
          <ul>
            <li>Giấy phép gắn với máy. Đổi tên máy không ảnh hưởng.</li>
            <li>Đổi máy hoặc cài lại Windows: gửi mã máy mới, bên bán cấp lại khoá.</li>
            <li>
              Lỡ mất khoá khi cài lại app (cùng máy): lấy lại ở trang{" "}
              <Link href="/tra-cuu-license">Tra cứu license</Link> bằng mã máy và số license.
            </li>
            <li>
              Gói Studio có khoá cho 2 máy (máy chính và máy dự phòng): gửi cả 2 mã máy.
            </li>
            <li>
              Hết 12 tháng cập nhật: app vẫn chạy bình thường với bản đang dùng. Chỉ các bản phát hành sau ngày hết hạn
              mới cần gia hạn.
            </li>
          </ul>
        ),
      },
    ],
  },
  {
    slug: "show-dau-tien",
    nhom: "Bắt đầu",
    tieuDe: "Dựng show đầu tiên trong 15 phút",
    moTa: "Từ kịch bản mẫu tới lúc bấm Phát: thêm nhạc, ảnh, bật màn chiếu, chia sẻ cho MC và lưu project.",
    tuKhoa: "bắt đầu nhanh mẫu import kéo thả phát output lưu vjproj",
    phan: [
      {
        id: "chon-mau",
        tieuDe: "1. Chọn kịch bản mẫu",
        noiDung: (
          <>
            <p>
              <Menu>File › Project mới từ mẫu</Menu> (hoặc thẻ <strong>Bắt đầu nhanh</strong> khi project trống). Có 7
              mẫu: tiệc cưới, lễ vu quy, lễ thành hôn, Year End Party, hội nghị khách hàng, khai trương, lễ tốt nghiệp.
            </p>
            <p>
              Hàng <strong>Chương trình</strong> ngay dưới thước thời gian hiện các mục nối tiếp nhau, mỗi mục có ghi chú
              cho MC. Một số mục là <strong>mục lặp chờ</strong> (vd. <em>Đón khách</em>): nhạc lặp cho tới khi
              bấm Chuyển tiếp. Xem kịch bản đầy đủ của từng mẫu ở trang <Link href="/vi-du">Ví dụ</Link>.
            </p>
            <Meo>
              Kịch bản của khách đang nằm trong Excel? Dùng <Menu>Kịch bản › Nhập kịch bản (dán từ Excel)…</Menu>, xem{" "}
              <Link href="/huong-dan/kich-ban#nhap-excel">Nhập kịch bản từ Excel</Link>.
            </Meo>
          </>
        ),
      },
      {
        id: "them-media",
        tieuDe: "2. Thêm nhạc và ảnh",
        noiDung: (
          <ol>
            <li>
              Panel <strong>Media</strong> › <strong>Import…</strong> (hoặc <Menu>File › Import media…</Menu>), chọn file
              mp3, wav, flac, ogg, png, jpg, mp4.
            </li>
            <li>
              Kéo bài nhạc thả vào track <em>Nhạc</em>, ngay dưới mục muốn phát. Kéo ảnh thả vào track <em>Hình</em>.
            </li>
            <li>
              Thả vào vùng trống dưới các track thì app tự tạo track đúng loại.
            </li>
            <li>Kéo mép trái / phải của clip để cắt cho vừa mục. Clip tự bám vào mép mục và playhead.</li>
          </ol>
        ),
      },
      {
        id: "man-chieu",
        tieuDe: "3. Bật màn chiếu",
        noiDung: (
          <>
            <p>
              Mục <strong>Màn hình trình chiếu</strong>: chọn màn hình phụ / máy chiếu rồi bấm <strong>Bật output</strong>.
              Chỉ có một màn hình thì chọn <strong>Cửa sổ thử</strong>.
            </p>
            <p>
              Tắt output: bấm lại nút, hoặc <Phim>Esc</Phim> trên cửa sổ output.
            </p>
          </>
        ),
      },
      {
        id: "chia-se-mc",
        tieuDe: "4. Chia sẻ kịch bản cho MC",
        noiDung: (
          <p>
            Panel phải › <strong>Web cho MC</strong> › <strong>Chia sẻ kịch bản cho MC</strong>. MC quét mã QR bằng điện
            thoại (cùng Wi-Fi với máy chạy app), anh/chị bấm <strong>Chấp nhận</strong>. Chi tiết ở{" "}
            <Link href="/huong-dan/mc-dao-dien">MC, đạo diễn và màn hình sân khấu</Link>.
          </p>
        ),
      },
      {
        id: "phat-luu",
        tieuDe: "5. Kiểm tra, phát và lưu",
        noiDung: (
          <>
            <ol>
              <li>
                <Menu>File › Kiểm tra trước show</Menu>: app rà file media, âm thanh, màn chiếu, link YouTube, Internet,
                web MC, trạng thái lưu.
              </li>
              <li>
                <Phim>Space</Phim> để phát / tạm dừng. <Phim>N</Phim> hoặc <Phim>PageDown</Phim> để chuyển sang mục sau.
              </li>
              <li>
                <Phim>Ctrl+S</Phim> để lưu file <code>.vjproj</code>. Nên lưu cùng thư mục với nhạc, ảnh.
              </li>
            </ol>
            <Meo>
              Mang show sang máy khác hoặc ra USB: <Menu>File › Đóng gói show…</Menu> chép project kèm toàn bộ nhạc, ảnh
              vào một thư mục.
            </Meo>
          </>
        ),
      },
    ],
  },

  /* ───────────── Dựng chương trình ───────────── */
  {
    slug: "timeline",
    nhom: "Dựng chương trình",
    tieuDe: "Timeline, track và clip",
    moTa: "Import media, kéo thả, cắt, fade, hiệu ứng vào/ra, crossfade, chữ trên hình, zoom timeline và hoàn tác.",
    tuKhoa: "clip track trim cắt fade crossfade hiệu ứng zoom undo hoàn tác ctrl+z kéo thả chữ text",
    phan: [
      {
        id: "track",
        tieuDe: "Track hình và track âm thanh",
        noiDung: (
          <ul>
            <li>
              Thêm track bằng nút <strong>➕ Track</strong> (góc trên bên phải cột tên track) hoặc menu{" "}
              <Menu>Track</Menu>. Chuột phải tên track › <strong>Xoá track</strong>.
            </li>
            <li>Track hình nằm trên cùng danh sách là lớp hình trên cùng.</li>
            <li>Nhiều track âm thanh phát cùng lúc, vd. một track nhạc nền và một track hiệu ứng.</li>
          </ul>
        ),
      },
      {
        id: "clip",
        tieuDe: "Di chuyển, cắt, xoá clip",
        noiDung: (
          <ul>
            <li>Kéo thân clip để di chuyển. Kéo sang lane của track cùng loại để chuyển clip sang track đó.</li>
            <li>Kéo mép trái / phải để cắt bớt đầu / cuối (trim).</li>
            <li>
              <Phim>S</Phim>: cắt đôi clip đang chọn tại playhead. <Phim>Delete</Phim>: xoá clip.
            </li>
            <li>Clip tự bám vào playhead, mép clip khác và ranh giới các mục chương trình.</li>
          </ul>
        ),
      },
      {
        id: "thuoc-tinh",
        tieuDe: "Thuộc tính clip: âm lượng, fade, hiệu ứng",
        noiDung: (
          <>
            <p>Chọn clip, panel <strong>Thuộc tính clip</strong> bên phải hiện:</p>
            <ul>
              <li>
                <strong>Clip âm thanh</strong>: âm lượng, fade in, fade out.
              </li>
              <li>
                <strong>Clip chữ</strong>: nội dung, cỡ chữ, màu.
              </li>
              <li>
                <strong>Clip hình và chữ</strong>: hiệu ứng vào / ra và thời gian chạy: Mờ dần, Trượt sang trái / phải /
                lên / xuống, Phóng to, Thu nhỏ.
              </li>
            </ul>
            <p>
              Clip hình liền nhau được hoà vào nhau (crossfade, chỉnh ở ô <em>Crossfade</em>). Clip đứng riêng hiện dần từ
              đen và mờ dần về đen.
            </p>
          </>
        ),
      },
      {
        id: "zoom",
        tieuDe: "Zoom và di chuyển trên timeline",
        noiDung: (
          <ul>
            <li>
              <Phim>Ctrl</Phim> + cuộn chuột: zoom quanh con trỏ, từ 0,1 giây tới nhiều ngày.
            </li>
            <li>Cuộn chuột: cuộn ngang. Click hoặc kéo trên thước thời gian: nhảy tới vị trí đó.</li>
            <li>
              <Phim>Home</Phim>: về đầu chương trình.
            </li>
          </ul>
        ),
      },
      {
        id: "hoan-tac",
        tieuDe: "Hoàn tác và làm lại",
        noiDung: (
          <>
            <p>
              <Phim>Ctrl+Z</Phim> hoàn tác, <Phim>Ctrl+Y</Phim> (hoặc <Phim>Ctrl+Shift+Z</Phim>) làm lại. Menu{" "}
              <Menu>Sửa</Menu> hiện số bước còn lại. App giữ tối đa 100 bước; các thao tác cách nhau dưới 1 giây được gộp
              làm một bước.
            </p>
            <p>
              Hoàn tác không làm dừng nhạc hay tắt màn chiếu, và không xoá nhật ký show hay kết quả bốc thăm đã quay.
            </p>
          </>
        ),
      },
    ],
  },
  {
    slug: "kich-ban",
    nhom: "Dựng chương trình",
    tieuDe: "Kịch bản chương trình: mục, lặp chờ, chuyển tiếp",
    moTa: "Chia show thành mục, chế độ AUTO/MANUAL, mục lặp chờ, nhập kịch bản từ Excel, in kịch bản, dự báo giờ kết thúc và rải nhạc nền.",
    tuKhoa: "mục chương trình auto manual lặp chờ hold chuyển tiếp excel google sheets csv in pdf dự báo kết thúc đếm ngược nhạc nền",
    phan: [
      {
        id: "muc",
        tieuDe: "Mục chương trình",
        noiDung: (
          <>
            <p>
              Hàng <strong>Chương trình</strong> chứa các mục nối tiếp nhau, vd. <em>Đón khách 60:00 → Khai mạc 3:00 →
              Cô dâu chú rể tiến vào 3:00…</em>
            </p>
            <ul>
              <li>
                Thêm mục: <Menu>Track › Mục chương trình</Menu> (mục 5 phút ở cuối kịch bản).
              </li>
              <li>Kéo mép phải của mục để đổi thời lượng; các mục sau tự dời theo.</li>
              <li>
                Click mục: panel phải sửa tên, thời lượng, màu, <strong>ghi chú cho MC</strong>, đổi thứ tự ⬆⬇, xoá.
              </li>
              <li>
                Double-click mục (hoặc <strong>⏩ Nhảy tới</strong>): tới đầu mục.
              </li>
              <li>
                Thanh trên cùng hiện mục đang chạy, thời gian còn lại (cam khi dưới 30 giây) và mục tiếp theo.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "auto-manual",
        tieuDe: "AUTO, MANUAL và mục lặp chờ",
        noiDung: (
          <>
            <ul>
              <li>
                <strong>AUTO</strong> (mặc định): hết mục thì tự chạy sang mục sau.
              </li>
              <li>
                <strong>MANUAL</strong>: hết mục thì mục đó lặp lại từ đầu (cả nhạc và hình) cho tới khi bấm{" "}
                <strong>⏭ Chuyển tiếp</strong>.
              </li>
              <li>
                Chỉ vài mục cần chờ (vd. <em>Đón khách</em> chờ khách đến đủ): giữ AUTO, chọn mục đó và tick{" "}
                <strong>🔁 Lặp chờ đến khi bấm Chuyển tiếp</strong>.
              </li>
            </ul>
            <p>
              <strong>Chuyển tiếp</strong>: phím <Phim>N</Phim> hoặc <Phim>PageDown</Phim> (dùng được cả khi đang chọn cửa
              sổ màn chiếu), nhảy ngay tới đầu mục sau. Điểm lặp được xử lý chính xác từng mẫu âm thanh nên không giật
              tiếng.
            </p>
            <Meo>
              Bút trình chiếu (presenter) gửi phím PageDown, nên bấm nút &quot;tới&quot; trên bút là Chuyển tiếp mục.
            </Meo>
          </>
        ),
      },
      {
        id: "nhap-excel",
        tieuDe: "Nhập kịch bản từ Excel / Google Sheets",
        noiDung: (
          <>
            <ol>
              <li>Trong Excel hoặc Google Sheets, chọn cả bảng kịch bản (kể cả dòng tiêu đề) và copy.</li>
              <li>
                <Menu>Kịch bản › Nhập kịch bản (dán từ Excel)…</Menu>, dán vào. Hoặc mở file CSV (UTF-8 / UTF-16).
              </li>
              <li>Xem trước, đọc các cảnh báo (nếu có) rồi bấm nhập.</li>
            </ol>
            <p>
              App nhận cột theo tiêu đề: <em>Nội dung</em>, <em>Thời gian</em>, <em>Thời lượng</em>, <em>Ghi chú</em>,{" "}
              <em>Âm thanh</em>… Đọc được các cách ghi giờ quen thuộc: <code>18:00 - 18:30</code>, <code>18h</code>,{" "}
              <code>30&apos;</code>, <code>5 phút</code>, <code>1 tiếng</code>. Chỗ nào app phải đoán đều có cảnh báo kèm
              số dòng.
            </p>
            <Meo>
              Trang <Link href="/vi-du">Ví dụ</Link> có nút tải CSV cho từng kịch bản mẫu: mở bằng Excel, sửa theo show
              của mình rồi nhập vào app.
            </Meo>
          </>
        ),
      },
      {
        id: "in",
        tieuDe: "In kịch bản cho ekip",
        noiDung: (
          <p>
            <Menu>Kịch bản › In kịch bản…</Menu> mở bản A4 trong trình duyệt: giờ, nội dung, thời lượng, ghi chú. In ra hoặc
            lưu PDF gửi ekip, nhà hàng, khách.
          </p>
        ),
      },
      {
        id: "du-bao",
        tieuDe: "Dự báo giờ kết thúc và đồng hồ đếm ngược",
        noiDung: (
          <ul>
            <li>
              Thanh chương trình luôn hiện <strong>«Kết thúc ≈ HH:MM»</strong>, tính theo vị trí đang phát và các mục còn
              lại.
            </li>
            <li>
              Nhập giờ kết thúc kế hoạch vào ô <strong>KH</strong> để thấy đang trễ hay sớm bao nhiêu phút. Trang MC cũng
              hiện thông tin này.
            </li>
            <li>
              Tick <strong>⏱ Đếm ngược trên màn trình chiếu</strong> ở một mục: màn chiếu hiện đồng hồ lớn kèm tên mục (vd.
              giờ giải lao, đếm ngược khai mạc).
            </li>
          </ul>
        ),
      },
      {
        id: "nhac-nen",
        tieuDe: "Rải nhạc nền khít thời lượng mục",
        noiDung: (
          <>
            <p>
              Mục dài như <em>Khai tiệc 20 phút</em> cần nhiều bài nối nhau. Chuột phải vào mục › <strong>Rải nhạc
              nền…</strong>:
            </p>
            <ul>
              <li>Chọn nhiều file nhạc, hoặc chọn bài có sẵn trong project.</li>
              <li>Crossfade 0–10 giây (mặc định 4), tuỳ chọn trộn ngẫu nhiên, tuỳ chọn xoá nhạc nền cũ trong mục.</li>
              <li>Xem trước số bài, tổng thời lượng rồi bấm <strong>Rải</strong>.</li>
            </ul>
            <p>
              App xếp bài xen kẽ trên hai track <em>Nhạc nền A / B</em> để các bài hoà vào nhau. Bài cuối được cắt và fade
              ra đúng lúc hết mục. Thiếu bài thì danh sách được lặp lại. Cả thao tác hoàn tác được bằng một lần{" "}
              <Phim>Ctrl+Z</Phim>.
            </p>
          </>
        ),
      },
    ],
  },

  /* ───────────── Âm thanh & màn chiếu ───────────── */
  {
    slug: "am-thanh",
    nhom: "Âm thanh & màn chiếu",
    tieuDe: "Âm thanh: pad hiệu ứng, PANIC, chống vỡ tiếng",
    moTa: "Chọn sound card, pad F1–F12, nút PANIC tắt dần toàn bộ âm thanh, limiter, cân bằng âm lượng và nghe thử bằng tai nghe.",
    tuKhoa: "sound card thiết bị pad hiệu ứng f1 f12 panic limiter chuẩn hoá loudness tai nghe nghe thử pre-listen",
    phan: [
      {
        id: "thiet-bi",
        tieuDe: "Chọn thiết bị phát",
        noiDung: (
          <>
            <p>
              <Menu>Âm thanh › Thiết bị phát</Menu>: chọn sound card nối ra mixer. Lựa chọn được nhớ cho lần sau.
            </p>
            <p>
              Sound card bị rút hoặc lỗi giữa show: app tự chuyển sang thiết bị khác và <strong>phát tiếp đúng vị
              trí</strong> (giữ trạng thái phát, âm lượng, vòng lặp chờ), kèm cảnh báo đỏ. Cắm lại thì có nút{" "}
              <strong>Quay lại «…»</strong>.
            </p>
          </>
        ),
      },
      {
        id: "pad",
        tieuDe: "Pad âm thanh F1–F12",
        noiDung: (
          <>
            <p>
              Panel phải › <strong>Pad âm thanh</strong>. Chuột phải vào ô pad để gán file, đặt tên, âm lượng và hai tuỳ
              chọn:
            </p>
            <ul>
              <li>
                <strong>Lặp</strong>: phát lặp, bấm lại để dừng (vd. nhạc trống hồi hộp khi bốc thăm).
              </li>
              <li>
                <strong>Hạ nhạc nền</strong>: nhạc timeline giảm còn 30% trong lúc pad phát (vd. tiếng vỗ tay, fanfare).
              </li>
            </ul>
            <p>
              Bấm ô hoặc phím <Phim>F1</Phim>–<Phim>F12</Phim> để phát, kể cả khi timeline đang dừng. Nút{" "}
              <strong>Dừng pad</strong> tắt tất cả. Bản miễn phí dùng F1–F2.
            </p>
          </>
        ),
      },
      {
        id: "panic",
        tieuDe: "PANIC: tắt dần toàn bộ âm thanh",
        noiDung: (
          <>
            <p>
              Nút <strong>PANIC</strong> đỏ trên thanh điều khiển, hoặc phím <Phim>Esc</Phim> ở cửa sổ chính: toàn bộ
              nhạc và pad giảm về 0 trong 1,5 giây rồi tạm dừng. Bấm lần hai trong lúc đang giảm thì tắt ngay (không có
              tiếng &quot;bụp&quot;).
            </p>
            <p>Lần phát sau âm lượng tổng trở lại như cũ. Nhật ký show ghi lại giờ bấm PANIC.</p>
          </>
        ),
      },
      {
        id: "an-toan",
        tieuDe: "Chống vỡ tiếng và cân bằng âm lượng",
        noiDung: (
          <ul>
            <li>
              <Menu>Âm thanh › Limiter master (−1 dBFS)</Menu>: bật sẵn, giữ tín hiệu không vượt ngưỡng để loa không bị vỡ
              tiếng. Đèn <strong>LIM</strong> cạnh đồng hồ mức sáng khi limiter đang giảm.
            </li>
            <li>
              <Menu>Âm thanh › Chuẩn hoá âm lượng nhạc (project này)</Menu>: app đo độ to từng bài và chỉnh về cùng mức,
              để không phải với tay kéo fader mỗi khi đổi bài. Project mới bật sẵn; project cũ giữ nguyên để không đổi âm
              thanh show đã dàn dựng. Danh sách media hiện độ to đo được và mức chỉnh.
            </li>
          </ul>
        ),
      },
      {
        id: "nghe-thu",
        tieuDe: "Nghe thử bằng tai nghe",
        noiDung: (
          <>
            <p>
              Cần sound card thứ hai (hoặc cổng tai nghe riêng). <Menu>Âm thanh › Thiết bị nghe thử</Menu>: chọn thiết bị
              đó.
            </p>
            <p>
              Nút 🎧 trên từng bài trong panel Media: nghe thử bài sắp phát mà khán phòng không nghe thấy, có thanh tua và
              âm lượng riêng. <Phim>Ctrl+Space</Phim> dừng / phát tiếp bài đang nghe thử, không đụng tới show đang chạy.
            </p>
          </>
        ),
      },
    ],
  },
  {
    slug: "man-chieu",
    nhom: "Âm thanh & màn chiếu",
    tieuDe: "Màn chiếu: video, YouTube, chữ, lời bài hát",
    moTa: "Xuất hình ra màn LED / máy chiếu, gắn video MP4 và YouTube theo mục, lower-third, chữ chạy và slide lời bài hát.",
    tuKhoa: "output màn led máy chiếu video mp4 youtube karaoke lower-third tên chức danh chữ chạy ticker lời bài hát slide",
    phan: [
      {
        id: "output",
        tieuDe: "Bật màn chiếu",
        noiDung: (
          <ul>
            <li>
              Mục <strong>Màn hình trình chiếu</strong>: chọn màn hình rồi <strong>Bật output</strong>. Hình hiện toàn màn
              hình trên màn đó.
            </li>
            <li>
              <strong>Cửa sổ thử</strong>: cửa sổ thường trên cùng màn hình, để tập khi chỉ có laptop.
            </li>
            <li>
              Khi đang phát hoặc đang bật output, app giữ máy và màn hình không ngủ.
            </li>
          </ul>
        ),
      },
      {
        id: "video",
        tieuDe: "Video MP4 theo mục",
        noiDung: (
          <>
            <ol>
              <li>
                Import file <code>.mp4</code> (H.264), <code>.m4v</code>, <code>.webm</code> vào Media.
              </li>
              <li>
                Chọn mục chương trình (vd. <em>Khai mạc – video nhìn lại năm qua</em>), chọn file ở ô <strong>Video</strong>.
              </li>
            </ol>
            <p>
              Tới mục đó, video phát toàn màn hình trên màn chiếu qua Edge / Chrome có sẵn. Video theo app: tạm dừng thì
              dừng, vào giữa mục thì tua tới đúng chỗ, mục lặp chờ thì video lặp, hết mục thì đóng.
            </p>
            <LuuY>
              Tiếng video ra loa mặc định của Windows. Tick <strong>Tắt tiếng video</strong> nếu muốn dùng nhạc timeline.
              File <code>.mov</code> chỉ phát được khi mã hoá H.264.
            </LuuY>
          </>
        ),
      },
      {
        id: "youtube",
        tieuDe: "YouTube và karaoke YouTube",
        noiDung: (
          <>
            <p>
              Chọn mục (vd. <em>Karaoke anh A</em>), dán link vào ô <strong>YouTube</strong>. Nhận link{" "}
              <code>youtube.com/watch?v=…</code>, <code>youtu.be/…</code>, shorts; thêm <code>t=1m30s</code> để bắt đầu
              giữa bài.
            </p>
            <ul>
              <li>Tới mục khi đang phát: video tự mở toàn màn hình trên màn chiếu.</li>
              <li>Tạm dừng app là tạm dừng video. Hết mục, Chuyển tiếp hoặc nhảy mục khác: video tự tắt.</li>
              <li>
                Có thể đăng nhập YouTube Premium một lần trong cửa sổ video (profile riêng của app) để không bị quảng cáo.
              </li>
            </ul>
            <LuuY>
              YouTube cần Internet. Video bị chủ kênh chặn nhúng sẽ mở trang YouTube thường: bấm <Phim>F</Phim> trên cửa
              sổ video để phóng toàn màn hình.
            </LuuY>
          </>
        ),
      },
      {
        id: "lower-third",
        tieuDe: "Lower-third: tên và chức danh",
        noiDung: (
          <>
            <p>Panel phải › <strong>Chữ trên màn hình</strong>:</p>
            <ul>
              <li>Chuẩn bị sẵn danh sách tên, chức danh người phát biểu (lưu trong project).</li>
              <li>4 kiểu: Thanh trái, Giữa dưới, Tối giản, Lễ cưới.</li>
              <li>
                Bấm <strong>Hiện</strong>: chữ trượt vào, giữ N giây rồi tự ẩn (0 = giữ tới khi bấm Ẩn).
              </li>
              <li>
                Ô <strong>Gõ nhanh</strong>: hiện ngay một tên chưa có trong danh sách.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "chu-chay",
        tieuDe: "Chữ chạy",
        noiDung: (
          <p>
            Cũng trong <strong>Chữ trên màn hình</strong>: dòng chữ chạy ngang ở đáy hoặc đỉnh màn chiếu, tốc độ Chậm / Vừa
            / Nhanh, có dải nền tối (vd. &quot;Wi-Fi: TiecCuoi · Mật khẩu: 12345678&quot;). Chữ chạy và lower-third độc lập
            với timeline: timeline dừng thì chữ vẫn chạy.
          </p>
        ),
      },
      {
        id: "loi-bai-hat",
        tieuDe: "Slide lời bài hát",
        noiDung: (
          <>
            <ol>
              <li>
                <Menu>Kịch bản › Lời bài hát…</Menu>, thêm bài, dán lời.
              </li>
              <li>
                Chọn số dòng mỗi slide, bấm <strong>Tách slide</strong>. Dòng trống ngăn cách slide; dòng nhãn như{" "}
                <code>[Điệp khúc]</code> được bỏ. Sửa trực tiếp từng slide nếu cần.
              </li>
              <li>Chọn kiểu: cỡ chữ, vị trí (giữa / dưới), nền (trong suốt / đen mờ / đen).</li>
              <li>
                Bấm <strong>Chiếu</strong>. <Phim>→</Phim> slide sau, <Phim>←</Phim> slide trước, <Phim>B</Phim> ẩn / hiện
                lời.
              </li>
            </ol>
            <p>
              Gắn bài vào mục chương trình thì tới mục, lời được nạp sẵn ở slide 1 (chưa hiện cho tới khi bấm{" "}
              <Phim>→</Phim>). Trang MC và màn hình sân khấu cũng hiện slide đang chiếu và slide kế tiếp.
            </p>
          </>
        ),
      },
    ],
  },

  /* ───────────── MC & khách mời ───────────── */
  {
    slug: "mc-dao-dien",
    nhom: "MC & khách mời",
    tieuDe: "MC, đạo diễn và màn hình sân khấu trên điện thoại",
    moTa: "Liên kết điện thoại MC bằng QR, giao diện MC, đạo diễn điều khiển từ xa, màn hình sân khấu và nhắn tin hai chiều.",
    tuKhoa: "web mc qr điện thoại liên kết thiết bị vai trò đạo diễn sân khấu stage nhắn tin wifi",
    phan: [
      {
        id: "lien-ket",
        tieuDe: "Liên kết điện thoại (mỗi máy một lần)",
        noiDung: (
          <>
            <ol>
              <li>
                Panel phải › <strong>Web cho MC</strong> › <strong>Chia sẻ kịch bản cho MC</strong>.
              </li>
              <li>
                MC quét <strong>mã QR</strong> trong panel bằng camera điện thoại (hoặc gửi link bằng nút{" "}
                <em>Sao chép link</em>).
              </li>
              <li>
                App hiện &quot;iPhone · Safari – 192.168.1.23 xin liên kết&quot;: bấm <strong>Chấp nhận</strong>.
              </li>
            </ol>
            <p>
              Máy đã chấp nhận nằm trong <strong>Thiết bị đã liên kết</strong>, lần sau không cần quét lại. Nút xoá cạnh mỗi
              máy là huỷ liên kết. Mỗi mã QR chỉ dùng được 1 lần; máy chưa được chấp nhận không xem được kịch bản.
            </p>
            <LuuY>
              Điện thoại phải dùng <strong>chung Wi-Fi / LAN</strong> với máy chạy app. Wi-Fi mới ở hội trường thường bị
              Windows xếp là <em>Public</em>: đổi sang <strong>Private</strong>. Xem{" "}
              <Link href="/huong-dan/xu-ly-su-co#dien-thoai">điện thoại không vào được trang</Link>.
            </LuuY>
          </>
        ),
      },
      {
        id: "trang-mc",
        tieuDe: "MC thấy gì trên điện thoại",
        noiDung: (
          <ul>
            <li>Mục đang diễn ra và đồng hồ đếm ngược: vàng khi còn dưới 30 giây, đỏ <code>+m:ss</code> khi quá giờ.</li>
            <li>&quot;Chờ đạo diễn chuyển tiếp&quot; khi mục đang lặp chờ.</li>
            <li>
              <strong>Ghi chú</strong> của mục bằng chữ lớn, chỉnh cỡ bằng A− / A+.
            </li>
            <li>Mục tiếp theo, toàn bộ kịch bản, giờ kết thúc dự kiến.</li>
          </ul>
        ),
      },
      {
        id: "vai-tro",
        tieuDe: "Vai trò: MC, Đạo diễn, Sân khấu",
        noiDung: (
          <>
            <p>Trong danh sách thiết bị, chọn vai trò cho từng máy. Điện thoại tự đổi giao diện sau vài giây.</p>
            <ul>
              <li>
                <strong>MC</strong> (mặc định): xem kịch bản, nhắn đạo diễn.
              </li>
              <li>
                <strong>Đạo diễn</strong>: điều khiển show từ điện thoại. Chuyển tiếp, Mục trước, Về đầu mục và Tới mục
                phải <strong>giữ 1 giây</strong> để chống bấm nhầm; Phát / Tạm dừng và AUTO chỉ cần bấm.
              </li>
              <li>
                <strong>Sân khấu</strong>: mở thẳng màn hình sân khấu.
              </li>
            </ul>
            <p>Vai trò không tính thêm suất thiết bị.</p>
          </>
        ),
      },
      {
        id: "san-khau",
        tieuDe: "Màn hình sân khấu (TV chân sân khấu)",
        noiDung: (
          <>
            <p>
              Trên TV hoặc màn hình dưới chân sân khấu, mở <code>http://&lt;IP máy chạy app&gt;:8080/stage</code> trên một
              máy đã liên kết (hoặc bấm <em>Chế độ sân khấu</em> cuối trang MC). Trang hiện đồng hồ còn lại rất to, tên mục,
              mục tiếp theo; tin của đạo diễn hiện thành dải đỏ 10 giây.
            </p>
            <LuuY>
              Dùng trình duyệt hoặc máy <strong>riêng</strong> cho màn hình sân khấu, không mở chung trình duyệt với trang
              MC. Tắt chế độ ngủ / screensaver của TV hoặc máy đó.
            </LuuY>
          </>
        ),
      },
      {
        id: "nhan-tin",
        tieuDe: "Nhắn tin MC ↔ đạo diễn",
        noiDung: (
          <ul>
            <li>
              Trong <strong>Web cho MC</strong> có nút nhắn nhanh (&quot;Kéo dài thêm&quot;, &quot;Rút ngắn lại&quot;,
              &quot;Mời cô dâu chú rể&quot;…) và ô gõ tự do.
            </li>
            <li>
              Tin hiện phủ toàn màn hình điện thoại MC, nhấp nháy và rung cho tới khi MC bấm <strong>Đã xem</strong>. App
              hiện ✓ theo từng máy.
            </li>
            <li>MC nhắn ngược lại (&quot;Cần thêm 2 phút&quot;, &quot;Sẵn sàng&quot;, &quot;Có sự cố&quot;…).</li>
          </ul>
        ),
      },
    ],
  },
  {
    slug: "tuong-tac-khach",
    nhom: "MC & khách mời",
    tieuDe: "Lời chúc, karaoke, bình chọn, bốc thăm",
    moTa: "Khách quét QR gửi lời chúc, đăng ký karaoke, bình chọn; bốc thăm may mắn công bằng trên màn chiếu.",
    tuKhoa: "lời chúc wishes karaoke khách đăng ký bài bình chọn poll vote bốc thăm quay số lucky draw qr khách",
    phan: [
      {
        id: "qr-khach",
        tieuDe: "QR khách",
        noiDung: (
          <>
            <p>
              Cần bật <strong>Web cho MC</strong>. Khách quét <strong>QR khách</strong> là vào trang gửi lời chúc, đăng ký
              karaoke và bình chọn (chỉ hiện các phần đang bật). QR khách không cần liên kết, không chiếm suất thiết bị, và
              giữ nguyên sau khi tắt mở app nên <strong>in lên bàn tiệc được</strong>. <strong>Đổi QR khách</strong> thì QR
              cũ hết hiệu lực.
            </p>
            <p>
              Bật <strong>Hiện QR khách</strong> để QR hiện ở góc màn chiếu. Khách cần dùng cùng Wi-Fi với máy chạy app.
            </p>
          </>
        ),
      },
      {
        id: "loi-chuc",
        tieuDe: "Tường lời chúc",
        noiDung: (
          <>
            <ol>
              <li>
                Panel <strong>Lời chúc</strong> › tick <strong>Nhận lời chúc từ khách</strong>.
              </li>
              <li>
                Khách gửi tên (tối đa 40 ký tự) và lời chúc (tối đa 200 ký tự, 4 dòng). Mỗi điện thoại 1 lời chúc mỗi 30
                giây.
              </li>
              <li>
                Bấm <strong>Duyệt</strong> / <strong>Bỏ</strong>, hoặc <strong>Duyệt tất cả</strong>. Lời chúc có từ thô tục
                được đánh dấu ⚠ và không bao giờ tự duyệt.
              </li>
            </ol>
            <p>
              Thẻ lời chúc mờ vào / ra trên màn chiếu. <strong>Xuất .txt</strong> để làm quà cho cô dâu chú rể.{" "}
              <strong>Xoá tất cả</strong> khi sang show khác. Bản miễn phí xoay vòng 10 lời gần nhất.
            </p>
          </>
        ),
      },
      {
        id: "karaoke",
        tieuDe: "Karaoke khách đăng ký qua QR",
        noiDung: (
          <>
            <ol>
              <li>
                Panel <strong>Karaoke khách</strong> › tick <strong>Nhận đăng ký karaoke</strong>.
              </li>
              <li>Khách nhập tên người hát và dán link YouTube của bài. Mỗi khách tối đa 3 bài chưa hát.</li>
              <li>
                Operator bấm <strong>Xem link</strong> để xem trước, rồi <strong>Duyệt</strong>. Bài vào hàng chờ, sắp xếp
                bằng ↑ / ↓.
              </li>
              <li>
                <strong>Hát bài kế</strong>: app chèn mục &quot;Karaoke: Người hát – Tên bài&quot; ngay sau mục đang chạy
                và phát. Các mục sau tự dời theo. Hát xong bấm <strong>Chuyển tiếp</strong> để về chương trình.
              </li>
            </ol>
            <p>
              Khách thấy trạng thái bài của mình: chờ duyệt, còn N bài nữa, đang hát. Bản miễn phí giới hạn hàng chờ 5 bài.
            </p>
          </>
        ),
      },
      {
        id: "binh-chon",
        tieuDe: "Bình chọn khán giả",
        noiDung: (
          <ul>
            <li>
              Panel <strong>Bình chọn khán giả</strong>: soạn trước câu hỏi, mỗi câu 2–6 lựa chọn (lưu trong project).
            </li>
            <li>
              <strong>Mở bình chọn</strong>: khách chọn trong tab Bình chọn, mỗi điện thoại 1 phiếu, đổi ý được khi còn mở.
            </li>
            <li>
              Màn chiếu hiện biểu đồ cột cập nhật trực tiếp kèm QR. Tuỳ chọn <strong>Ẩn số liệu khi đang mở</strong> để giữ
              hồi hộp.
            </li>
            <li>
              <strong>Đóng bình chọn</strong> chốt kết quả vào project; <strong>Sao chép CSV</strong> lấy kết quả. Bản miễn
              phí tối đa 30 phiếu mỗi vòng.
            </li>
          </ul>
        ),
      },
      {
        id: "boc-tham",
        tieuDe: "Bốc thăm may mắn",
        noiDung: (
          <>
            <ol>
              <li>
                Panel <strong>Bốc thăm may mắn</strong>: dán danh sách tên (mỗi dòng một người, trùng tự bỏ) hoặc chọn dải
                số. Đặt tên giải.
              </li>
              <li>
                Bấm <strong>Quay</strong>: màn chiếu chạy hiệu ứng khoảng 6 giây, dừng ở người trúng và bắn pháo giấy. Bấm{" "}
                <strong>Ẩn</strong> để tắt.
              </li>
            </ol>
            <p>
              Người trúng được chọn bằng bộ sinh số ngẫu nhiên của Windows, xác suất đều cho mọi người; mặc định không quay
              lại người đã trúng. Kết quả (giờ, giải, người trúng) lưu trong project, có nút <strong>Sao chép</strong> để
              dán vào Excel / Zalo.
            </p>
            <Meo>
              Gán nhạc trống hồi hộp vào một pad chế độ <strong>Lặp</strong>, bấm pad trước khi quay và bấm lại khi công bố.
            </Meo>
          </>
        ),
      },
    ],
  },

  /* ───────────── Chạy show chuyên nghiệp ───────────── */
  {
    slug: "van-hanh-show",
    nhom: "Chạy show chuyên nghiệp",
    tieuDe: "Trước, trong và sau show",
    moTa: "Danh sách việc cần làm trước giờ diễn, khi có sự cố giữa show và báo cáo nghiệm thu gửi khách sau show.",
    tuKhoa: "checklist kiểm tra trước show đóng gói usb tự lưu autosave khôi phục crash mất điện báo cáo sau show nghiệm thu csv",
    phan: [
      {
        id: "truoc-show",
        tieuDe: "Trước show (đến sớm 60 phút)",
        noiDung: (
          <ol>
            <li>
              Ở nhà: <Menu>File › Đóng gói show…</Menu> chép project và toàn bộ nhạc, ảnh ra USB. App báo file thiếu nếu
              có.
            </li>
            <li>Tại hội trường: mở project từ thư mục gói show, nối HDMI và âm thanh.</li>
            <li>
              Chọn <Menu>Âm thanh › Thiết bị phát</Menu>, bật output trên màn LED / máy chiếu.
            </li>
            <li>Đổi Wi-Fi hội trường sang Private, bật Web cho MC, liên kết điện thoại MC và đạo diễn.</li>
            <li>
              <Menu>File › Kiểm tra trước show</Menu>: sửa hết mục báo đỏ.
            </li>
            <li>Chạy thử vài giây mỗi mục có YouTube / video. Nhập giờ kết thúc kế hoạch vào ô KH.</li>
            <li>
              Lưu (<Phim>Ctrl+S</Phim>). Đưa con trỏ về mục đầu (vd. <em>Đón khách</em>, lặp chờ) và phát.
            </li>
          </ol>
        ),
      },
      {
        id: "trong-show",
        tieuDe: "Trong show",
        noiDung: (
          <ul>
            <li>
              <Phim>N</Phim> / <Phim>PageDown</Phim> chuyển mục khi MC ra hiệu, hoặc để đạo diễn chuyển từ điện thoại.
            </li>
            <li>Theo dõi «Kết thúc ≈ HH:MM» và độ trễ; nhắn MC &quot;Rút ngắn lại&quot; khi cần.</li>
            <li>
              Có sự cố âm thanh (hú, tiếng lạ): <strong>PANIC</strong> (<Phim>Esc</Phim>) để tắt dần trong 1,5 giây.
            </li>
            <li>
              App tự lưu vài giây một lần. Máy tắt đột ngột hay mất điện: mở lại app, chọn khôi phục để về đúng project,
              đúng mục, đúng vị trí. App không tự phát lại, bấm <Phim>Space</Phim> khi đã sẵn sàng.
            </li>
          </ul>
        ),
      },
      {
        id: "sau-show",
        tieuDe: "Sau show: báo cáo cho khách",
        noiDung: (
          <>
            <p>
              App tự ghi nhật ký từng mục: giờ bắt đầu, thời gian thực đã chạy (không tính lúc tạm dừng), cách chuyển mục.{" "}
              <Menu>Kịch bản › Báo cáo sau show…</Menu> xuất:
            </p>
            <ul>
              <li>
                <strong>HTML</strong>: bảng kế hoạch so với thực tế từng mục, mục quá giờ tô đỏ, in được.
              </li>
              <li>
                <strong>CSV</strong>: mở bằng Excel (dấu phân cách theo cài đặt vùng của Windows nên tách đúng cột).
              </li>
            </ul>
            <p>
              Sang show mới: <Menu>Kịch bản › Xoá nhật ký show…</Menu>. Bản miễn phí vẫn ghi nhật ký, nâng cấp rồi xuất
              được.
            </p>
          </>
        ),
      },
    ],
  },
  {
    slug: "dieu-khien-tu-xa",
    nhom: "Chạy show chuyên nghiệp",
    tieuDe: "Stream Deck, Companion và phím tắt tuỳ chỉnh",
    moTa: "Điều khiển show bằng Stream Deck / Bitfocus Companion qua HTTP hoặc OSC, và gán lại phím tắt theo thói quen.",
    tuKhoa: "stream deck companion bitfocus http osc api token touchosc phím tắt hotkey gán phím",
    phan: [
      {
        id: "bat",
        tieuDe: "Bật điều khiển từ xa",
        noiDung: (
          <ul>
            <li>
              Panel phải › <strong>Điều khiển từ xa</strong> › <strong>Bật điều khiển từ xa</strong>.
            </li>
            <li>
              <strong>Chỉ máy này</strong> (mặc định) khi Companion chạy trên chính laptop chạy show;{" "}
              <strong>Cả mạng LAN</strong> khi Stream Deck nối vào máy khác (cần mạng Private và cho phép qua tường lửa).
            </li>
            <li>
              Bấm <strong>Sao chép</strong> để lấy token dán vào Companion. <strong>Đổi</strong> để thu hồi token cũ.
            </li>
          </ul>
        ),
      },
      {
        id: "companion",
        tieuDe: "Cấu hình Bitfocus Companion (HTTP)",
        noiDung: (
          <>
            <ol>
              <li>
                <strong>Connections</strong> › thêm <strong>Generic: HTTP Requests</strong>, Base URL{" "}
                <code>http://127.0.0.1:8090/api/</code>.
              </li>
              <li>
                Tạo nút, action <strong>POST</strong>, URL <code>next</code>, header{" "}
                <code>{`{"Authorization": "Bearer <token>"}`}</code>. Không có ô header thì dùng URL{" "}
                <code>next?token=&lt;token&gt;</code>.
              </li>
            </ol>
            <p>Gợi ý một trang Stream Deck:</p>
            <div className="bang-cuon">
              <table className="bang">
                <thead>
                  <tr>
                    <th>Nút</th>
                    <th>Lệnh</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["PHÁT / DỪNG", "toggle"],
                    ["CHUYỂN TIẾP", "next"],
                    ["VỀ ĐẦU MỤC", "restart"],
                    ["MỤC TRƯỚC", "prev"],
                    ["AUTO", "auto/toggle"],
                    ["TẮT MÀN", "output/off"],
                    ["PANIC", "panic"],
                    ["Mục 1…8", "goto/1 … goto/8"],
                    ["Pad F3", "pad/3"],
                    ["Tên người phát biểu 2 / ẩn", "lower/2 · lower/hide"],
                    ["Quay bốc thăm / ẩn", "lucky/draw · lucky/hide"],
                    ["Hát bài karaoke kế", "karaoke/next"],
                    ["Mở câu bình chọn 2 / đóng", "poll/2 · poll/close"],
                    ["Lời bài hát: sau / trước / ẩn", "lyrics_next · lyrics_prev · lyrics_blank"],
                  ].map(([nut, lenh]) => (
                    <tr key={nut}>
                      <td>{nut}</td>
                      <td>
                        <code>{lenh}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ),
      },
      {
        id: "osc",
        tieuDe: "OSC (TouchOSC, Companion Generic OSC)",
        noiDung: (
          <p>
            Tick ô <strong>OSC</strong> trong panel, cổng UDP mặc định 9000. Gửi <code>/vj/next</code>,{" "}
            <code>/vj/goto</code> kèm số nguyên <code>3</code>, <code>/vj/output</code> kèm 1 / 0… OSC không có token: bật
            chế độ LAN thì mọi máy trong mạng đều gửi được lệnh.
          </p>
        ),
      },
      {
        id: "phim-tat",
        tieuDe: "Gán lại phím tắt",
        noiDung: (
          <>
            <p>
              <Menu>Sửa › Phím tắt…</Menu>: mỗi hành động (Phát / Tạm dừng, Chuyển tiếp, PANIC, Pad 1–12, Lời bài hát…) có
              tối đa 2 phím. Bấm ô › nhấn tổ hợp phím mới. Trùng phím thì app hỏi gán lại. Có nút Mặc định và Xuất / Nhập
              JSON để mang sang máy khác.
            </p>
            <Meo>
              Dùng bút trình chiếu để lật lời bài hát: gán PageDown / PageUp cho <em>Lời bài hát: slide sau / trước</em> (khi
              đó Chuyển tiếp mục dùng phím N).
            </Meo>
          </>
        ),
      },
    ],
  },
  {
    slug: "may-du-phong",
    nhom: "Chạy show chuyên nghiệp",
    tieuDe: "Máy dự phòng nóng",
    moTa: "Hai laptop chạy song song: máy chính mất tín hiệu 2 giây thì máy dự phòng tự tiếp quản và phát tiếp đúng chỗ.",
    tuKhoa: "dự phòng backup hot backup máy chính tiếp quản studio udp mã ghép",
    phan: [
      {
        id: "chuan-bi",
        tieuDe: "Chuẩn bị",
        noiDung: (
          <>
            <p>
              Tính năng của gói <NhanGoi goi="Studio" />.
            </p>
            <ol>
              <li>Hai laptop cùng mạng LAN. Chép project và media sang máy B bằng <Menu>File › Đóng gói show…</Menu>.</li>
              <li>
                Mở panel <strong>Máy dự phòng nóng</strong> trên cả hai máy. Bấm <strong>Tạo mã</strong> ở một máy, gõ mã
                ghép đó sang máy kia; để cùng cổng UDP (mặc định 9100).
              </li>
              <li>
                Máy A chọn <strong>Máy chính</strong> và nhập IP máy B. Máy B chọn <strong>Máy dự phòng</strong>.
              </li>
              <li>Cho phép VJ-Vituarl qua Windows Firewall ở mạng Private trên cả hai máy.</li>
            </ol>
          </>
        ),
      },
      {
        id: "hoat-dong",
        tieuDe: "Khi chạy show",
        noiDung: (
          <ul>
            <li>
              Máy B theo máy A về vị trí phát, Phát / Dừng và AUTO (lệch thường dưới 50 ms), trong lúc đó máy B tắt tiếng và
              tắt màn chiếu.
            </li>
            <li>
              Máy A mất tín hiệu 2 giây khi đang phát: máy B <strong>tự tiếp quản</strong>, mở tiếng dần, bật màn chiếu và
              phát tiếp. Kỹ thuật chuyển kênh trên mixer / switcher sang máy B.
            </li>
            <li>
              Tiếp quản thủ công: <strong>Tiếp quản ngay…</strong> trên máy B. Máy A sống lại thì tự tắt tiếng; bấm{" "}
              <strong>Nhận lại quyền</strong> để máy B quay về chế độ theo.
            </li>
          </ul>
        ),
      },
      {
        id: "gioi-han",
        tieuDe: "Đồng bộ những gì",
        noiDung: (
          <p>
            Chỉ đồng bộ vị trí phát, Phát / Dừng và AUTO. <strong>Không</strong> đồng bộ lower-third, chữ chạy, pad, lời chúc,
            bình chọn, bốc thăm và video / YouTube: sau khi máy B tiếp quản, operator bật lại các phần này trên máy B.
          </p>
        ),
      },
    ],
  },

  /* ───────────── Tra cứu ───────────── */
  {
    slug: "xu-ly-su-co",
    nhom: "Tra cứu",
    tieuDe: "Xử lý sự cố thường gặp",
    moTa: "Điện thoại MC không vào được, không có tiếng, YouTube không hiện, màn chiếu sai màn hình, app tắt đột ngột.",
    tuKhoa: "lỗi sự cố không vào được public private firewall không có tiếng youtube chặn cổng bận crash khôi phục",
    phan: [
      {
        id: "dien-thoai",
        tieuDe: "Điện thoại MC / khách không vào được trang",
        noiDung: (
          <ol>
            <li>Điện thoại và máy chạy app có cùng Wi-Fi / LAN không? Wi-Fi khách của nhà hàng thường tách riêng từng máy.</li>
            <li>
              Windows: <strong>Settings › Network &amp; Internet</strong> › chọn mạng đang dùng › <strong>Private</strong>.
            </li>
            <li>Cho phép VJ-Vituarl qua Windows Firewall ở mạng Private (bộ cài có tuỳ chọn này khi cài bằng admin).</li>
            <li>Cổng 8080 bận thì app tự dùng 8081, 8082…: quét lại QR mới trong panel.</li>
            <li>Bản miễn phí chỉ cho 1 thiết bị MC: huỷ liên kết máy cũ hoặc nâng cấp.</li>
          </ol>
        ),
      },
      {
        id: "khong-tieng",
        tieuDe: "Không có tiếng",
        noiDung: (
          <ul>
            <li>
              Kiểm tra <Menu>Âm thanh › Thiết bị phát</Menu> đúng sound card nối ra mixer.
            </li>
            <li>Có cảnh báo đỏ &quot;đã chuyển sang thiết bị khác&quot;: cắm lại dây rồi bấm Quay lại.</li>
            <li>Bài mới import còn &quot;đang chuẩn bị N%&quot; trong panel Media: đợi app chuẩn bị xong.</li>
            <li>
              Video / YouTube ra loa mặc định của Windows, không ra sound card của app: đặt loa mặc định của Windows đúng
              thiết bị.
            </li>
          </ul>
        ),
      },
      {
        id: "youtube",
        tieuDe: "YouTube không phát / có quảng cáo",
        noiDung: (
          <ul>
            <li>Cần Internet. Kiểm tra bằng Kiểm tra trước show.</li>
            <li>Video bị chặn nhúng mở trang YouTube thường: bấm F để toàn màn hình.</li>
            <li>Đăng nhập YouTube Premium một lần trong cửa sổ video của app để bỏ quảng cáo.</li>
            <li>Lỡ đóng cửa sổ video giữa chừng: app không tự mở lại cho tới mục sau.</li>
          </ul>
        ),
      },
      {
        id: "man-chieu",
        tieuDe: "Màn chiếu hiện sai màn hình / không hiện",
        noiDung: (
          <ul>
            <li>Windows: Win+P › chọn Extend (Mở rộng), không chọn Duplicate.</li>
            <li>Tắt output, chọn lại đúng màn hình trong mục Màn hình trình chiếu, bật lại.</li>
            <li>Lỡ bấm Esc trên cửa sổ output là tắt output: bật lại bằng nút Bật output.</li>
          </ul>
        ),
      },
      {
        id: "tat-dot-ngot",
        tieuDe: "App tắt đột ngột, mất điện",
        noiDung: (
          <p>
            Mở lại app: app hỏi khôi phục project, mục và vị trí đang chạy từ bản tự lưu. Chọn khôi phục, kiểm tra màn chiếu
            và âm thanh rồi bấm <Phim>Space</Phim>. Có máy dự phòng nóng (Studio) thì máy B đã tự tiếp quản trong lúc đó.
          </p>
        ),
      },
      {
        id: "smartscreen",
        tieuDe: "Windows chặn bộ cài",
        noiDung: (
          <p>
            Cảnh báo <em>«Windows protected your PC»</em>: bấm <strong>More info › Run anyway</strong>. Bản cài chưa có chữ ký
            số, bên em đang làm.
          </p>
        ),
      },
    ],
  },
  {
    slug: "phim-tat",
    nhom: "Tra cứu",
    tieuDe: "Bảng phím tắt",
    moTa: "Tất cả phím tắt mặc định: phát, chuyển mục, PANIC, pad, cắt clip, hoàn tác, lời bài hát, nghe thử.",
    tuKhoa: "phím tắt hotkey space n pagedown esc f1 ctrl+z ctrl+s",
    phan: [
      {
        id: "bang",
        tieuDe: "Phím tắt mặc định",
        noiDung: (
          <>
            <div className="bang-cuon">
              <table className="bang">
                <thead>
                  <tr>
                    <th>Phím</th>
                    <th>Tác dụng</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ["Space", "Phát / tạm dừng (cả khi đang chọn cửa sổ màn chiếu)"],
                      ["N · PageDown", "Chuyển tiếp sang mục sau"],
                      ["Home", "Về đầu chương trình"],
                      ["Esc (cửa sổ chính)", "PANIC: tắt dần toàn bộ âm thanh trong 1,5 giây"],
                      ["Esc (cửa sổ màn chiếu)", "Tắt output"],
                      ["F1 – F12", "Phát pad âm thanh"],
                      ["S", "Cắt clip đang chọn tại playhead"],
                      ["Delete · Backspace", "Xoá clip / mục đang chọn"],
                      ["Ctrl+Z", "Hoàn tác"],
                      ["Ctrl+Y · Ctrl+Shift+Z", "Làm lại"],
                      ["Ctrl+S · Ctrl+O", "Lưu / mở project"],
                      ["→ · ←", "Lời bài hát: slide sau / trước"],
                      ["B", "Lời bài hát: ẩn / hiện"],
                      ["Ctrl+Space", "Nghe thử bằng tai nghe: dừng / phát tiếp"],
                      ["Ctrl + cuộn chuột", "Zoom timeline"],
                    ] as const
                  ).map(([p, t]) => (
                    <tr key={p}>
                      <td>
                        <kbd>{p}</kbd>
                      </td>
                      <td>{t}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Đổi phím ở <Menu>Sửa › Phím tắt…</Menu>. Phím tắt không chạy khi đang gõ chữ trong một ô nhập hoặc khi có hộp
              thoại đang mở, để tránh bấm nhầm.
            </p>
          </>
        ),
      },
    ],
  },
];

export const timBai = (slug: string) => BAI.find((b) => b.slug === slug);
