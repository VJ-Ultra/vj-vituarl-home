import type { ReactNode } from "react";

/** Phím bấm, vd. <Phim>Ctrl+S</Phim>. */
export function Phim({ children }: { children: ReactNode }) {
  return <kbd>{children}</kbd>;
}

/** Đường dẫn menu trong app, vd. <Menu>File › Lưu</Menu>. */
export function Menu({ children }: { children: ReactNode }) {
  return <strong className="menu">{children}</strong>;
}

/** Hộp mẹo. */
export function Meo({ children }: { children: ReactNode }) {
  return (
    <aside className="hop meo">
      <strong>Mẹo</strong>
      <div>{children}</div>
    </aside>
  );
}

/** Hộp lưu ý quan trọng. */
export function LuuY({ children }: { children: ReactNode }) {
  return (
    <aside className="hop luu-y">
      <strong>Lưu ý</strong>
      <div>{children}</div>
    </aside>
  );
}

/** Nhãn gói (Pro / Studio) cho tính năng không có ở bản miễn phí. */
export function NhanGoi({ goi }: { goi: string }) {
  return <span className="nhan-goi">{goi}</span>;
}
