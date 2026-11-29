/** Bỏ dấu tiếng Việt, chữ thường – để gõ "loi chuc" vẫn ra "Lời chúc". */
export const chuan = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();
