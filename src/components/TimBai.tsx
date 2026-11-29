"use client";

import Link from "next/link";
import { useState } from "react";
import { chuan } from "@/lib/chuan";

export type TheBai = { slug: string; nhom: string; tieuDe: string; moTa: string; tim: string };

/** Danh sách bài hướng dẫn theo nhóm, kèm ô tìm kiếm (lọc ngay trên trình duyệt). */
export function TimBai({ bai, nhom }: { bai: TheBai[]; nhom: readonly string[] }) {
  const [q, setQ] = useState("");
  const tu = chuan(q).split(/\s+/).filter(Boolean);
  const loc = tu.length === 0 ? bai : bai.filter((b) => tu.every((t) => b.tim.includes(t)));

  return (
    <>
      <label className="o-tim">
        <span className="an">Tìm trong hướng dẫn</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm: karaoke, QR, không có tiếng, Stream Deck…"
          autoComplete="off"
        />
      </label>
      {loc.length === 0 && (
        <p className="ghi-chu">
          Không thấy bài nào khớp «{q}». Thử từ khác, hoặc xem <Link href="/huong-dan/xu-ly-su-co">Xử lý sự cố</Link>.
        </p>
      )}
      {nhom.map((n) => {
        const ds = loc.filter((b) => b.nhom === n);
        if (ds.length === 0) return null;
        return (
          <section key={n} className="nhom-bai">
            <h2>{n}</h2>
            <ul className="luoi ba">
              {ds.map((b) => (
                <li key={b.slug}>
                  <Link href={`/huong-dan/${b.slug}`} className="the-link">
                    <h3>{b.tieuDe}</h3>
                    <p>{b.moTa}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
