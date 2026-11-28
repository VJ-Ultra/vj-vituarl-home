import Image from "next/image";
import { NutLienHe } from "./NutLienHe";

export function DauTrang() {
  return (
    <header className="dau-trang">
      <div className="wrap top">
        <a className="logo" href="#">
          <Image src="/logo.png" alt="" width={36} height={36} priority />
          <strong>VJ-Vituarl</strong>
        </a>
        <nav aria-label="Điều hướng">
          <a href="#tinh-nang">Tính năng</a>
          <a href="#bang-gia">Bảng giá</a>
          <a href="#hoi-dap">Hỏi đáp</a>
          <NutLienHe className="btn nho">Nhắn Zalo</NutLienHe>
        </nav>
      </div>
    </header>
  );
}
