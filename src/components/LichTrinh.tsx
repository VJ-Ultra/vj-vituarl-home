"use client";

import { useState } from "react";
import type { Muc } from "@/content/vi-du";

const gio = (phut: number) => {
  const m = ((Math.round(phut) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/** Ô CSV: luôn đặt trong ngoặc kép, nhân đôi dấu ngoặc kép bên trong. */
const o = (s: string | number) => `"${String(s).replace(/"/g, '""')}"`;

/**
 * Bảng kịch bản có giờ từng mục theo giờ bắt đầu người xem nhập,
 * kèm nút tải CSV / sao chép để nhập vào app (Kịch bản › Nhập kịch bản).
 */
export function LichTrinh({ ten, muc }: { ten: string; muc: Muc[] }) {
  const [batDau, setBatDau] = useState("18:00");
  const [daChep, setDaChep] = useState(false);
  const [h, m] = batDau.split(":").map(Number);
  const goc = Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : 18 * 60;

  // Phút bắt đầu của từng mục = giờ bắt đầu + tổng thời lượng các mục trước.
  const moc = muc.map((_, i) => goc + muc.slice(0, i).reduce((s, x) => s + x[1], 0));
  const t = goc + muc.reduce((s, x) => s + x[1], 0);
  const dong = muc.map(([tenMuc, phut, cho, ghiChu], i) => ({
    tenMuc,
    phut,
    cho,
    ghiChu,
    tu: gio(moc[i]),
    den: gio(moc[i] + phut),
  }));

  const bang = (sep: string, q: (s: string | number) => string | number) =>
    [
      ["Thời gian", "Nội dung", "Thời lượng", "Ghi chú"].map(q).join(sep),
      ...dong.map((d) => [`${d.tu} - ${d.den}`, d.tenMuc, d.phut, d.ghiChu].map(q).join(sep)),
    ].join("\r\n");

  const taiCsv = () => {
    // BOM UTF-8 để Excel mở đúng dấu tiếng Việt.
    const blob = new Blob(["﻿" + bang(",", o)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Kịch bản ${ten}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const chep = async () => {
    // Dạng bảng (tab) giống khi copy từ Excel – dán thẳng vào Nhập kịch bản.
    const tsv = bang("\t", (s) => String(s).replace(/[\t\r\n]+/g, " "));
    try {
      await navigator.clipboard.writeText(tsv);
      setDaChep(true);
      setTimeout(() => setDaChep(false), 2500);
    } catch {
      /* trình duyệt chặn clipboard: còn nút tải CSV */
    }
  };

  return (
    <div className="lich-trinh">
      <div className="cong-cu">
        <label>
          Giờ bắt đầu{" "}
          <input type="time" value={batDau} onChange={(e) => setBatDau(e.target.value || "18:00")} />
        </label>
        <span className="ghi-chu">
          Kết thúc dự kiến <strong>{gio(t)}</strong>
        </span>
        <span className="nut-nhom">
          <button type="button" className="btn ghost nho" onClick={chep}>
            {daChep ? "Đã sao chép ✓" : "Sao chép để dán vào app"}
          </button>
          <button type="button" className="btn nho" onClick={taiCsv}>
            Tải file CSV
          </button>
        </span>
      </div>
      <div className="bang-cuon">
        <table className="bang kich-ban">
          <thead>
            <tr>
              <th>Giờ</th>
              <th>Mục</th>
              <th>Phút</th>
              <th>Ghi chú cho MC / kỹ thuật</th>
            </tr>
          </thead>
          <tbody>
            {dong.map((d, i) => (
              <tr key={i}>
                <td className="gio">
                  {d.tu}
                  <span>–{d.den}</span>
                </td>
                <td>
                  <strong>{d.tenMuc}</strong>
                  {d.cho && <span className="nhan-cho">🔁 lặp chờ</span>}
                </td>
                <td className="so">{d.phut}</td>
                <td>{d.ghiChu}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="ghi-chu">
        Giờ trên bảng tính theo thời lượng kế hoạch. Mục <strong>🔁 lặp chờ</strong> chạy tới khi bấm Chuyển tiếp, nên giờ
        thật có thể muộn hơn. Trong app, thanh chương trình luôn hiện giờ kết thúc dự kiến theo tình hình thực tế.
      </p>
      <p className="ghi-chu">
        Mẫu này có sẵn trong app (<strong>File › Project mới từ mẫu</strong>), đã đánh dấu các mục lặp chờ. File CSV dùng
        khi muốn sửa kịch bản trong Excel trước: nhập bằng <strong>Kịch bản › Nhập kịch bản</strong> rồi tick lại{" "}
        <strong>Lặp chờ</strong> cho các mục cần chờ.
      </p>
    </div>
  );
}
