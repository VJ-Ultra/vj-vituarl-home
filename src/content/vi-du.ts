/**
 * Trang Ví dụ: 7 kịch bản mẫu có sẵn trong app.
 *
 * Mục, số phút, lặp chờ và ghi chú chép NGUYÊN từ crates/app/src/templates.rs (repo VJ-Vituarl).
 * Sửa mẫu trong app thì sửa lại ở đây cho khớp.
 */

/** [tên mục, số phút, lặp chờ, ghi chú cho MC / kỹ thuật] */
export type Muc = [string, number, boolean, string];

export type GoiY = { tieuDe: string; noiDung: string; bai?: string };

export type ViDu = {
  slug: string;
  ten: string;
  loai: string;
  /** Câu giới thiệu ngắn cho thẻ và SEO. */
  moTa: string;
  goi: string;
  /** Cách dùng các tính năng của app cho đúng loại sự kiện này. `bai` = slug bài hướng dẫn liên quan. */
  goiY: GoiY[];
  muc: Muc[];
};

export const VI_DU: ViDu[] = [
  {
    slug: "tiec-cuoi",
    ten: "Tiệc cưới",
    loai: "Tiệc nhà hàng",
    moTa: "Từ đón khách, cô dâu chú rể tiến vào, nghi thức, khai tiệc tới karaoke và tiễn khách.",
    goi: "Pro cho người chạy show; Studio cho nhà hàng chạy mỗi tối",
    goiY: [
      { tieuDe: "Đón khách bằng slide ảnh cưới", noiDung: "Thả ảnh cưới liền nhau trên track Hình dưới mục «Đón khách»: ảnh tự hoà vào nhau. Mục lặp chờ nên nhạc và ảnh lặp tới khi khách đến đủ.", bai: "timeline" },
      { tieuDe: "Tên người phát biểu kiểu «Lễ cưới»", noiDung: "Nhập sẵn tên đại diện hai họ vào lower-third, chọn kiểu Lễ cưới. Tới lúc mời phát biểu chỉ cần bấm Hiện.", bai: "man-chieu" },
      { tieuDe: "Tường lời chúc", noiDung: "In QR khách lên bàn tiệc. Khách gửi lời chúc, operator duyệt, lời chúc lên màn LED. Hết tiệc xuất .txt tặng cô dâu chú rể.", bai: "tuong-tac-khach" },
      { tieuDe: "Karaoke khách mời", noiDung: "Bật nhận đăng ký karaoke trong mục «Văn nghệ». Khách tự gửi link YouTube; bấm Hát bài kế là app chèn mục và phát.", bai: "tuong-tac-khach" },
      { tieuDe: "Nhạc nền khai tiệc", noiDung: "Chuột phải mục «Khai tiệc» › Rải nhạc nền… chọn 6–8 bài nhẹ: app xếp khít 20 phút, bài cuối fade ra đúng lúc hết mục.", bai: "kich-ban" },
      { tieuDe: "Tiếng vỗ tay, nhạc cắt bánh", noiDung: "Gán vào pad F1–F12 với tuỳ chọn Hạ nhạc nền để bắn đúng khoảnh khắc MC dẫn.", bai: "am-thanh" },
    ],
    muc: [
      ["Đón khách", 60, true, "Nhạc nhẹ không lời, chiếu slide ảnh cưới. MC chưa lên sân khấu. Khách đến đủ → Chuyển tiếp."],
      ["Khai mạc", 3, false, "MC chào mừng quan khách, giới thiệu lý do buổi tiệc. Nhạc nền nhỏ."],
      ["Giới thiệu hai bên gia đình", 4, false, "Mời đại diện hai họ đứng dậy chào quan khách. Chiếu ảnh gia đình nếu có."],
      ["Cô dâu chú rể tiến vào", 3, true, "Tắt đèn khán phòng, bật nhạc tiến vào lễ đường. Chờ cô dâu chú rể tới sân khấu rồi Chuyển tiếp."],
      ["Đại diện gia đình phát biểu", 5, false, "Mời đại diện nhà trai (hoặc nhà gái) lên phát biểu. Hạ nhạc nền."],
      ["Nghi thức: trao nhẫn, rót rượu, cắt bánh", 8, true, "Nhạc lãng mạn. MC dẫn từng nghi thức. Xong nghi thức cắt bánh → Chuyển tiếp."],
      ["Cô dâu chú rể tri ân cha mẹ", 5, false, "Cô dâu chú rể phát biểu cảm ơn, tri ân cha mẹ hai bên. Nhạc nền xúc động, nhỏ."],
      ["Nâng ly chúc mừng", 2, false, "Mời toàn thể quan khách nâng ly. Nhạc sôi động."],
      ["Khai tiệc", 20, false, "MC mời quan khách dùng tiệc. Nhạc nền nhẹ."],
      ["Văn nghệ – karaoke khách mời", 30, false, "Mỗi bài karaoke nên là một mục riêng: ➕ Track › Mục chương trình (mục mới nằm cuối kịch bản, bấm ⬆ trong panel phải để đưa lên ngay sau mục này), rồi gắn link YouTube vào mục đó để tự bật bài."],
      ["Cô dâu chú rể chào bàn", 30, false, "Nhạc nền. MC nhắc khách chụp ảnh cùng cô dâu chú rể."],
      ["Tung hoa cưới", 5, false, "Mời các bạn trẻ chưa lập gia đình lên sân khấu. Nhạc vui, đếm ngược 3-2-1."],
      ["Cảm ơn và tiễn khách", 10, true, "MC cảm ơn thay mặt hai gia đình. Nhạc tiễn khách tới khi khách về hết."],
    ],
  },
  {
    slug: "le-vu-quy",
    ten: "Lễ vu quy (nhà gái)",
    loai: "Lễ tại tư gia nhà gái",
    moTa: "Đón nhà trai, trình lễ vật, lễ gia tiên, trao nhẫn và rước dâu tại nhà gái.",
    goi: "Free hoặc vé 3 ngày",
    goiY: [
      { tieuDe: "Chờ đoàn nhà trai", noiDung: "Mục «Đón nhà trai» lặp chờ: nhạc lễ lặp cho tới khi đoàn tới cổng, bấm N để vào lễ.", bai: "kich-ban" },
      { tieuDe: "Không có màn chiếu cũng dùng được", noiDung: "Lễ tại nhà thường chỉ có loa. Kịch bản, nhạc theo mục và trang MC trên điện thoại vẫn chạy đủ, không cần bật output.", bai: "mc-dao-dien" },
      { tieuDe: "Lễ gia tiên", noiDung: "Mục «Làm lễ gia tiên» ghi chú tắt nhạc: để trống track nhạc ở mục này, hoặc đặt âm lượng clip rất nhỏ.", bai: "timeline" },
    ],
    muc: [
      ["Đón nhà trai", 15, true, "Nhạc lễ. Chờ đoàn nhà trai tới cổng rồi Chuyển tiếp."],
      ["Giới thiệu thành phần hai họ", 5, false, "Đại diện hai họ giới thiệu thành phần tham dự."],
      ["Trình lễ vật", 10, false, "Nhà trai trình lễ vật, nhà gái nhận lễ."],
      ["Mời cô dâu ra mắt hai họ", 5, true, "Nhạc nhẹ. Chờ cô dâu ra chào hai họ rồi Chuyển tiếp."],
      ["Làm lễ gia tiên", 15, false, "Cô dâu chú rể thắp hương bàn thờ gia tiên. Tắt nhạc hoặc nhạc rất nhỏ."],
      ["Trao nhẫn – đeo trang sức", 5, false, "Chú rể trao nhẫn, mẹ chồng đeo trang sức cho cô dâu. Nhạc lãng mạn nhỏ."],
      ["Trao quà – lời dặn của cha mẹ", 10, false, "Cha mẹ hai bên trao quà, dặn dò. Nhạc nền nhẹ."],
      ["Rước dâu", 5, true, "Nhạc tiễn dâu. Chờ đoàn rời nhà rồi Chuyển tiếp/kết thúc."],
    ],
  },
  {
    slug: "le-thanh-hon",
    ten: "Lễ thành hôn (nhà trai)",
    loai: "Lễ tại tư gia nhà trai",
    moTa: "Đón dâu về nhà trai, lễ gia tiên, ra mắt họ hàng và mời dùng tiệc.",
    goi: "Free hoặc vé 3 ngày",
    goiY: [
      { tieuDe: "Chờ đoàn rước dâu", noiDung: "Mục đầu lặp chờ: nhạc lễ chạy mãi tới khi đoàn về, không phải canh giờ.", bai: "kich-ban" },
      { tieuDe: "Mời dùng tiệc", noiDung: "Mục cuối lặp chờ với nhạc nền: hai họ vào tiệc lúc nào cũng được, nhạc không bị tắt giữa chừng.", bai: "kich-ban" },
    ],
    muc: [
      ["Đón dâu về nhà trai", 10, true, "Nhạc lễ. Chờ đoàn rước dâu về tới nơi rồi Chuyển tiếp."],
      ["Giới thiệu thành phần hai họ", 5, false, "Đại diện nhà trai giới thiệu thành phần, cảm ơn nhà gái đưa dâu."],
      ["Làm lễ gia tiên nhà trai", 10, false, "Cô dâu chú rể thắp hương bàn thờ gia tiên nhà trai. Tắt nhạc hoặc nhạc rất nhỏ."],
      ["Ra mắt họ hàng nhà trai", 5, false, "Cô dâu chào họ hàng nhà trai. Nhạc nhẹ."],
      ["Trao quà – lời dặn của cha mẹ", 10, false, "Cha mẹ chú rể trao quà, dặn dò. Nhạc nền nhẹ."],
      ["Cảm ơn – mời dùng tiệc", 5, true, "Đại diện nhà trai cảm ơn, mời hai họ dùng tiệc. Nhạc nền tới khi vào tiệc."],
    ],
  },
  {
    slug: "year-end-party",
    ten: "Year End Party",
    loai: "Tiệc cuối năm doanh nghiệp",
    moTa: "Check-in, tiết mục mở màn, video năm qua, vinh danh, văn nghệ, minigame và bốc thăm may mắn.",
    goi: "Pro hoặc Studio",
    goiY: [
      { tieuDe: "Video nhìn lại năm qua", noiDung: "Gắn file MP4 vào ô Video của mục «Khai mạc»: tới mục là video tự phát toàn màn LED, hết mục tự đóng.", bai: "man-chieu" },
      { tieuDe: "Vinh danh", noiDung: "Nhập danh sách người được vinh danh vào lower-third; mỗi lần đọc tên bấm Hiện. Nhạc trao giải để ở pad.", bai: "man-chieu" },
      { tieuDe: "Bốc thăm may mắn", noiDung: "Dán danh sách nhân viên hoặc dải số phiếu, đặt tên giải, bấm Quay. Nhạc trống hồi hộp gán pad Lặp. Kết quả lưu lại, sao chép gửi phòng nhân sự.", bai: "tuong-tac-khach" },
      { tieuDe: "Bình chọn tiết mục được yêu thích", noiDung: "Soạn trước câu hỏi với tên các tiết mục. Mở bình chọn sau phần văn nghệ: biểu đồ cột cập nhật trực tiếp trên màn chiếu.", bai: "tuong-tac-khach" },
      { tieuDe: "Stream Deck cho đạo diễn", noiDung: "Gán Chuyển tiếp, Quay bốc thăm, Hiện tên vinh danh lên Stream Deck qua Companion.", bai: "dieu-khien-tu-xa" },
      { tieuDe: "Báo cáo gửi khách hàng", noiDung: "Hết show xuất báo cáo kế hoạch so với thực tế từng mục để nghiệm thu.", bai: "van-hanh-show" },
    ],
    muc: [
      ["Check-in – đón khách", 30, true, "Nhạc sôi động, chiếu logo/backdrop. Đủ người → Chuyển tiếp."],
      ["Tiết mục mở màn", 5, false, "Múa/nhảy mở màn. Tắt đèn khán phòng, nhạc tiết mục."],
      ["Khai mạc – video nhìn lại năm qua", 5, false, "Tắt đèn, chiếu video năm qua. MC lên chào sau video."],
      ["Phát biểu của Tổng giám đốc", 10, false, "Nhạc lên sân khấu khi mời CEO. Hạ nhạc khi phát biểu."],
      ["Vinh danh cá nhân – phòng ban xuất sắc", 20, false, "Đọc tên, nhạc trao giải, chiếu ảnh người được vinh danh."],
      ["Khai tiệc", 20, false, "MC mời nâng ly. Nhạc nền."],
      ["Văn nghệ các phòng ban", 40, false, "Mỗi tiết mục nên là một mục riêng (nhạc beat / link YouTube)."],
      ["Minigame giao lưu", 15, false, "Nhạc nền vui, hiệu ứng âm thanh khi có người thắng."],
      ["Bốc thăm may mắn", 20, false, "Chuẩn bị danh sách. Nhạc trống hồi hộp khi quay số."],
      ["Chụp ảnh tập thể", 10, true, "Nhạc vui. Chụp xong → Chuyển tiếp."],
      ["Bế mạc", 5, true, "MC cảm ơn, hẹn năm sau. Nhạc kết tới khi khách về."],
    ],
  },
  {
    slug: "hoi-nghi",
    ten: "Hội nghị khách hàng",
    loai: "Hội nghị / hội thảo",
    moTa: "Đón khách, khai mạc, phát biểu, trình bày giải pháp, giải lao, hỏi đáp, ký kết và tiệc trưa.",
    goi: "Pro hoặc Studio",
    goiY: [
      { tieuDe: "Giải lao có đồng hồ đếm ngược", noiDung: "Tick «Đếm ngược trên màn trình chiếu» ở mục «Giải lao»: khách thấy còn bao nhiêu phút để quay lại.", bai: "kich-ban" },
      { tieuDe: "Màn hình sân khấu cho diễn giả", noiDung: "Đặt một TV dưới chân sân khấu mở trang /stage: diễn giả thấy thời gian còn lại rất to, tin của đạo diễn hiện dải đỏ.", bai: "mc-dao-dien" },
      { tieuDe: "Tên và chức danh đại biểu", noiDung: "Nhập sẵn danh sách đại biểu vào lower-third kiểu Thanh trái hoặc Tối giản.", bai: "man-chieu" },
      { tieuDe: "Kịch bản từ Excel của khách", noiDung: "Khách gửi kịch bản dạng bảng: copy cả bảng, dán vào Kịch bản › Nhập kịch bản.", bai: "kich-ban" },
    ],
    muc: [
      ["Đón khách – đăng ký", 30, true, "Nhạc nhẹ, chiếu slide giới thiệu công ty. Đủ khách → Chuyển tiếp."],
      ["Khai mạc – giới thiệu đại biểu", 5, false, "MC tuyên bố lý do, giới thiệu đại biểu. Nhạc chào đón."],
      ["Phát biểu chào mừng", 10, false, "Lãnh đạo công ty phát biểu. Tắt nhạc."],
      ["Trình bày sản phẩm / giải pháp", 30, false, "Chuyển màn hình sang slide diễn giả nếu cần."],
      ["Giải lao – tea-break", 15, true, "Nhạc nhẹ, chiếu slide nhà tài trợ. Khách vào lại chỗ → Chuyển tiếp."],
      ["Chia sẻ của khách hàng", 15, false, "Video hoặc khách mời chia sẻ."],
      ["Hỏi đáp", 20, false, "MC điều phối câu hỏi, nhắc thời gian còn lại."],
      ["Ký kết – trao kỷ niệm chương", 10, false, "Nhạc trang trọng khi ký kết / trao kỷ niệm chương."],
      ["Chụp ảnh lưu niệm", 10, true, "Nhạc nhẹ. Chụp xong → Chuyển tiếp."],
      ["Tiệc trưa – giao lưu", 60, false, "Nhạc nền nhẹ."],
    ],
  },
  {
    slug: "khai-truong",
    ten: "Khai trương",
    loai: "Khai trương cửa hàng / văn phòng",
    moTa: "Đón khách, khai mạc, múa lân, phát biểu, tặng hoa, cắt băng và tham quan.",
    goi: "Free, vé 3 ngày hoặc Pro",
    goiY: [
      { tieuDe: "Cắt băng", noiDung: "Mục «Cắt băng khai trương» lặp chờ với nhạc sôi động; gán tiếng pháo / fanfare vào pad để bắn đúng lúc kéo băng.", bai: "am-thanh" },
      { tieuDe: "Múa lân", noiDung: "Đội lân có trống riêng: để trống track nhạc ở mục này, hoặc kéo mục xuống sau cắt băng nếu cần.", bai: "kich-ban" },
      { tieuDe: "Chữ chạy chương trình khuyến mãi", noiDung: "Bật chữ chạy ở đáy màn LED với thông tin khuyến mãi khai trương trong lúc tham quan.", bai: "man-chieu" },
    ],
    muc: [
      ["Đón khách", 20, true, "Nhạc vui tươi. Đủ khách → Chuyển tiếp."],
      ["Khai mạc", 3, false, "MC tuyên bố lý do, giới thiệu đại biểu."],
      ["Múa lân", 15, false, "Tắt nhạc nền (đội lân có trống riêng). Nhiều nơi múa lân sau cắt băng – kéo mục này xuống nếu cần."],
      ["Phát biểu của chủ doanh nghiệp", 5, false, "Hạ nhạc nền."],
      ["Tặng hoa chúc mừng của đối tác", 5, false, "MC đọc tên đối tác, nhạc chúc mừng, chụp ảnh."],
      ["Cắt băng khai trương", 5, true, "Nhạc sôi động, pháo giấy. Cắt băng xong → Chuyển tiếp."],
      ["Tham quan – tiệc nhẹ", 30, false, "Nhạc nền nhẹ."],
    ],
  },
  {
    slug: "le-tot-nghiep",
    ten: "Lễ tốt nghiệp",
    loai: "Trao bằng tốt nghiệp",
    moTa: "Đón khách, chào cờ, phát biểu, khen thưởng thủ khoa, trao bằng, văn nghệ và chụp ảnh lưu niệm.",
    goi: "Pro (trường học nhắn Zalo để có giá riêng)",
    goiY: [
      { tieuDe: "Trao bằng 45 phút", noiDung: "Rải nhạc nền trang trọng khít 45 phút cho mục trao bằng, không phải canh bài hết giữa chừng.", bai: "kich-ban" },
      { tieuDe: "Tên tân khoa trên màn chiếu", noiDung: "Nhập sẵn danh sách tân khoa vào lower-third; MC đọc tên tới đâu, operator bấm Hiện tới đó. Tên chưa có trong danh sách thì dùng ô Gõ nhanh.", bai: "man-chieu" },
      { tieuDe: "Chào cờ", noiDung: "Thả Quốc ca vào đầu mục «Chào cờ» trên track Nhạc, rồi kéo mép phải của mục cho khớp với cuối bài (mép mục tự bám vào mép clip).", bai: "timeline" },
    ],
    muc: [
      ["Đón khách – tân khoa vào chỗ", 20, true, "Nhạc nhẹ. Đủ người → Chuyển tiếp."],
      ["Chào cờ", 5, false, "Phát Quốc ca. Mời toàn thể đứng dậy."],
      ["Tuyên bố lý do – giới thiệu đại biểu", 5, false, "MC đọc thành phần đại biểu. Nhạc chào đón nhỏ."],
      ["Phát biểu của Ban giám hiệu", 10, false, "Tắt nhạc."],
      ["Đọc quyết định công nhận tốt nghiệp", 5, false, "Tắt nhạc."],
      ["Khen thưởng thủ khoa", 10, false, "Nhạc trao giải, chiếu ảnh thủ khoa."],
      ["Trao bằng tốt nghiệp", 45, false, "Nhạc nền trang trọng lặp lại. MC đọc tên từng tân khoa."],
      ["Phát biểu đại diện tân khoa", 5, false, "Hạ nhạc."],
      ["Văn nghệ", 15, false, "Tiết mục của sinh viên."],
      ["Chụp ảnh lưu niệm", 15, true, "Nhạc vui tươi tới khi chụp ảnh xong."],
    ],
  },
];

export const timViDu = (slug: string) => VI_DU.find((v) => v.slug === slug);

export const tongPhut = (v: ViDu) => v.muc.reduce((s, m) => s + m[1], 0);

/** "3 giờ 5 phút", giống cách app ghi ở thẻ Bắt đầu nhanh. */
export function dinhDangPhut(m: number) {
  const h = Math.floor(m / 60);
  const p = Math.round(m % 60);
  if (h === 0) return `${p} phút`;
  return p === 0 ? `${h} giờ` : `${h} giờ ${p} phút`;
}
