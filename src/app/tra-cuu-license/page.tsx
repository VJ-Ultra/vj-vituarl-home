import type { Metadata } from "next";
import Link from "next/link";
import { NutLienHe } from "@/components/NutLienHe";
import { TraCuuLicense } from "@/components/TraCuuLicense";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Tra cứu license",
  description:
    "Tra cứu license VJ-Vituarl bằng mã máy và số license: gói, hạn cập nhật, và tải lại khoá kích hoạt (.vjlic) khi cài lại app.",
  alternates: { canonical: `${SITE_URL}/tra-cuu-license` },
};

export default function TraCuu() {
  return (
    <main className="wrap">
      <p className="duong-dan">
        <Link href="/">Trang chủ</Link> › Tra cứu license
      </p>
      <h1>Tra cứu license</h1>
      <p className="phu">
        Xem gói, hạn cập nhật và tải lại khoá kích hoạt khi cài lại app hoặc lỡ mất file .vjlic.
      </p>

      <div className="hai-cot">
        <section>
          <TraCuuLicense />
        </section>
        <section>
          <h2>Lấy mã máy và số license ở đâu?</h2>
          <ol>
            <li>
              Mở VJ-Vituarl › <strong>Trợ giúp › Giấy phép…</strong>
            </li>
            <li>
              <strong>Mã máy</strong> có dạng <code>XXXX-XXXX-XXXX-XXXX</code>.
            </li>
            <li>
              <strong>Số license</strong> (bắt đầu bằng <code>L-</code>) hiện ngay dưới tên gói khi đã kích hoạt, và có
              trong tin nhắn bên em gửi kèm khoá.
            </li>
          </ol>
          <h2>Đổi máy, cài lại Windows?</h2>
          <p>
            Cài lại Windows có thể làm đổi mã máy. Khi đó khoá cũ không dùng được nữa: nhắn Zalo gửi mã máy mới, bên em cấp
            lại khoá. Xem thêm <Link href="/huong-dan/giay-phep">hướng dẫn Giấy phép</Link>.
          </p>
          <p>
            <NutLienHe className="btn ghost">Nhắn Zalo hỗ trợ</NutLienHe>
          </p>
        </section>
      </div>
    </main>
  );
}
