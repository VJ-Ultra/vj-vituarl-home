/** Nhãn số phiên bản gắn trên nút tải, vd «v0.1.2». Không có version thì không hiện gì. */
export function PhienBan({ version }: { version: string | null }) {
  if (!version) return null;
  return <span className="phien-ban">{`v${version}`}</span>;
}
