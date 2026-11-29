import Link from "next/link";

export default function KhongThay() {
  return (
    <main className="wrap khong-thay">
      <h1>Không tìm thấy trang</h1>
      <p className="phu">Trang này không có hoặc đã đổi địa chỉ.</p>
      <p className="cta">
        <Link className="btn" href="/">
          Về trang chủ
        </Link>
        <Link className="btn ghost" href="/huong-dan">
          Hướng dẫn sử dụng
        </Link>
        <Link className="btn ghost" href="/vi-du">
          Kịch bản mẫu
        </Link>
      </p>
    </main>
  );
}
