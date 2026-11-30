"use client";

import { useState } from "react";
import { LICENSE_API } from "@/config/site";

type KetQua = {
  id: string;
  customer: string;
  plan: "pro" | "studio";
  machines: string[];
  issued: string;
  expires: string | null;
  updatesUntil: string;
  status: "con-han" | "het-cap-nhat" | "het-ve" | "da-thay";
  daThay: boolean;
  moiNhat: boolean;
  key: string;
};

const ngay = (d: string) => d.split("-").reverse().join("/");

const TRANG_THAI: Record<KetQua["status"], { nhan: string; giai: string }> = {
  "con-han": { nhan: "Đang dùng được", giai: "License dùng được cho mọi bản app phát hành tới ngày hết hạn cập nhật." },
  "het-cap-nhat": {
    nhan: "Hết hạn cập nhật",
    giai: "App vẫn chạy bình thường với các bản phát hành trước ngày hết hạn. Muốn dùng bản mới hơn thì nhắn Zalo để gia hạn.",
  },
  "het-ve": { nhan: "Vé đã hết", giai: "Vé theo sự kiện đã hết hạn; app đã về bản miễn phí. Nhắn Zalo nếu cần vé mới hoặc mua Pro." },
  "da-thay": {
    nhan: "Đã chuyển sang máy khác",
    giai: "License này đã được cấp lại cho máy khác (đổi máy). Khoá dưới đây chỉ dùng cho máy cũ.",
  },
};

/** Khách nhập mã máy + số license, nhận lại thông tin và khoá (gọi Worker quản lý license). */
export function TraCuuLicense() {
  const [may, setMay] = useState("");
  const [so, setSo] = useState("");
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState("");
  const [kq, setKq] = useState<KetQua | null>(null);
  const [daChep, setDaChep] = useState(false);

  async function gui(e: React.FormEvent) {
    e.preventDefault();
    setDang(true);
    setLoi("");
    setKq(null);
    try {
      const r = await fetch(`${LICENSE_API}/api/tra-cuu`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ machine: may, id: so }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) setLoi(j.error || "Không tra cứu được, thử lại sau.");
      else setKq(j as KetQua);
    } catch {
      setLoi("Không kết nối được máy chủ tra cứu. Kiểm tra mạng rồi thử lại.");
    } finally {
      setDang(false);
    }
  }

  function taiFile() {
    if (!kq) return;
    const url = URL.createObjectURL(new Blob([`${kq.key}\n`], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `VJ-Vituarl-${kq.id}.vjlic`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function chep() {
    if (!kq) return;
    try {
      await navigator.clipboard.writeText(kq.key);
      setDaChep(true);
      setTimeout(() => setDaChep(false), 2500);
    } catch {
      /* trình duyệt chặn: vẫn còn nút tải file */
    }
  }

  const tt = kq ? TRANG_THAI[kq.status] : null;

  return (
    <>
      <form className="tra-cuu" onSubmit={gui}>
        <label>
          Mã máy
          <input
            value={may}
            onChange={(e) => setMay(e.target.value)}
            placeholder="XXXX-XXXX-XXXX-XXXX"
            required
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <label>
          Số license
          <input
            value={so}
            onChange={(e) => setSo(e.target.value)}
            placeholder="L-20261130-XXXX-000000"
            required
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <button className="btn" type="submit" disabled={dang}>
          {dang ? "Đang tra cứu…" : "Tra cứu"}
        </button>
      </form>

      {loi && (
        <p className="hop luu-y" role="alert">
          {loi}
        </p>
      )}

      {kq && tt && (
        <section className={`ket-qua ${kq.status}`} aria-live="polite">
          <p className="loai">{tt.nhan}</p>
          <h2>{kq.customer}</h2>
          {kq.moiNhat && (
            <p className="ghi-chu">
              License đã được gia hạn / cấp lại: đây là license mới nhất <strong>{kq.id}</strong>. Hãy kích hoạt khoá dưới
              đây.
            </p>
          )}
          <dl>
            <dt>Số license</dt>
            <dd>
              <code>{kq.id}</code>
            </dd>
            <dt>Gói</dt>
            <dd>{kq.expires ? "Vé theo sự kiện (Pro)" : kq.plan === "studio" ? "Studio" : "Pro"}</dd>
            <dt>Mã máy</dt>
            <dd>
              <code>{kq.machines.join(", ")}</code>
            </dd>
            <dt>Ngày cấp</dt>
            <dd>{ngay(kq.issued)}</dd>
            {kq.expires && (
              <>
                <dt>Dùng được tới</dt>
                <dd>hết ngày {ngay(kq.expires)}</dd>
              </>
            )}
            <dt>Cập nhật tới</dt>
            <dd>{ngay(kq.updatesUntil)}</dd>
          </dl>
          <p className="ghi-chu">{tt.giai}</p>
          <p className="khoa-license">{kq.key}</p>
          <p className="cta">
            <button type="button" className="btn" onClick={taiFile}>
              Tải file .vjlic
            </button>
            <button type="button" className="btn ghost" onClick={chep}>
              {daChep ? "Đã sao chép ✓" : "Sao chép khoá"}
            </button>
          </p>
          <p className="ghi-chu">
            Kích hoạt: mở VJ-Vituarl › <strong>Trợ giúp › Giấy phép…</strong>, mở file .vjlic hoặc dán khoá.
          </p>
        </section>
      )}
    </>
  );
}
