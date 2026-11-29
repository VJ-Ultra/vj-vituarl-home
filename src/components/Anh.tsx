import Image from "next/image";
import type { ReactNode } from "react";

/** Ảnh tính năng (chụp từ app thật) kèm chú thích. */
export function Anh({
  src,
  alt,
  width,
  height,
  chuThich,
  kieu,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  chuThich: ReactNode;
  kieu?: "khung-dt" | "doc";
}) {
  return (
    <figure className={kieu ? `anh ${kieu}` : "anh"}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 720px) 100vw, 540px" />
      <figcaption>{chuThich}</figcaption>
    </figure>
  );
}
