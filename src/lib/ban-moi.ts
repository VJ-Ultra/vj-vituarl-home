import { LATEST_JSON_URL, RELEASES_URL } from "@/config/site";

export type BanMoi = { version: string; release_date: string; url: string; sha256: string; notes: string };

/**
 * Đọc latest.json lúc build. Lỗi mạng hay file sai dạng thì trả null:
 * trang Tải về vẫn có link tới trang phát hành, build không hỏng.
 */
// Mỗi lần build một URL riêng: Workers Builds giữ cache fetch của Next (.next/cache) giữa các
// lần build, nếu dùng URL cố định thì trang Tải về kẹt ở bản cũ. Trong cùng một lần build các
// trang vẫn dùng chung một lần tải.
const URL_LAN_BUILD = `${LATEST_JSON_URL}?build=${Date.now()}`;

export async function docBanMoi(): Promise<BanMoi | null> {
  try {
    const r = await fetch(URL_LAN_BUILD, { cache: "force-cache", signal: AbortSignal.timeout(10_000) });
    if (!r.ok) return null;
    const j = (await r.json()) as Partial<BanMoi>;
    if (typeof j.version !== "string" || typeof j.url !== "string" || !j.url.startsWith("https://github.com/")) return null;
    return {
      version: j.version,
      release_date: String(j.release_date ?? ""),
      url: j.url,
      sha256: String(j.sha256 ?? ""),
      notes: String(j.notes ?? ""),
    };
  } catch {
    return null;
  }
}

/** "2026-11-29" → "29/11/2026" */
export const ngayVN = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? d.split("-").reverse().join("/") : d);

/** Link tải thẳng file .exe của bản mới nhất; không đọc được latest.json thì về trang phát hành. */
export async function linkTai(): Promise<string> {
  return (await banTai()).url;
}

/** Link tải + số phiên bản (null khi không đọc được latest.json) để ghi lên nút tải. */
export async function banTai(): Promise<{ url: string; version: string | null }> {
  const ban = await docBanMoi();
  return { url: ban?.url ?? RELEASES_URL, version: ban?.version ?? null };
}
