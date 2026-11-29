import Image from "next/image";
import Link from "next/link";
import { MenuGon } from "./MenuGon";
import { NutLienHe } from "./NutLienHe";

const MENU: [string, string][] = [
  ["/#tinh-nang", "Tính năng"],
  ["/vi-du", "Ví dụ"],
  ["/huong-dan", "Hướng dẫn"],
  ["/#bang-gia", "Bảng giá"],
  ["/tai-ve", "Tải về"],
];

export function DauTrang() {
  return (
    <header className="dau-trang">
      <div className="wrap top">
        <Link className="logo" href="/">
          <Image src="/logo.png" alt="" width={36} height={36} priority />
          <strong>VJ-Vituarl</strong>
        </Link>
        <nav aria-label="Điều hướng" className="menu-rong">
          {MENU.map(([href, ten]) => (
            <Link key={href} href={href}>
              {ten}
            </Link>
          ))}
          <NutLienHe className="btn nho">Nhắn Zalo</NutLienHe>
        </nav>
        {/* Điện thoại: menu gập. */}
        <MenuGon>
          {MENU.map(([href, ten]) => (
            <Link key={href} href={href}>
              {ten}
            </Link>
          ))}
          <NutLienHe className="btn">Nhắn Zalo</NutLienHe>
        </MenuGon>
      </div>
    </header>
  );
}
