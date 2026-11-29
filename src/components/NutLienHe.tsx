import type { ReactNode } from "react";
import { LIEN_HE } from "@/config/site";

export type KenhLienHe = "zalo" | "dien-thoai" | "email";

/** Link thật của một kênh liên hệ, hoặc null nếu chưa cấu hình. */
export function linkLienHe(kenh: KenhLienHe): string | null {
  switch (kenh) {
    case "zalo":
      return LIEN_HE.zalo ? `https://zalo.me/${LIEN_HE.zalo.replace(/\D/g, "")}` : null;
    case "dien-thoai":
      return LIEN_HE.dienThoai ? `tel:${LIEN_HE.dienThoai.replace(/[^\d+]/g, "")}` : null;
    case "email":
      return LIEN_HE.email ? `mailto:${LIEN_HE.email}` : null;
  }
}

export const daCoLienHe = () => Boolean(LIEN_HE.zalo || LIEN_HE.dienThoai || LIEN_HE.email);

/** Nút liên hệ: có số thì mở Zalo / gọi / email, chưa có thì tới mục Liên hệ ở trang chủ. */
export function NutLienHe({
  kenh = "zalo",
  className = "btn",
  children,
  ariaLabel,
}: {
  kenh?: KenhLienHe;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const href = linkLienHe(kenh);
  const ngoai = href?.startsWith("https:");
  return (
    <a
      className={className}
      href={href ?? "/#lien-he"}
      aria-label={ariaLabel}
      {...(ngoai ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}
