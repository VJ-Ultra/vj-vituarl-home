import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NutLienHe } from "@/components/NutLienHe";
import { BAI, NHOM, timBai } from "@/content/huong-dan";
import { SITE_URL } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return BAI.map((b) => ({ bai: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/huong-dan/[bai]">): Promise<Metadata> {
  const b = timBai((await params).bai);
  if (!b) return {};
  return {
    title: `${b.tieuDe} – Hướng dẫn`,
    description: b.moTa,
    alternates: { canonical: `${SITE_URL}/huong-dan/${b.slug}` },
    openGraph: { type: "article", title: b.tieuDe, description: b.moTa, url: `${SITE_URL}/huong-dan/${b.slug}` },
  };
}

export default async function BaiHuongDan({ params }: PageProps<"/huong-dan/[bai]">) {
  const b = timBai((await params).bai);
  if (!b) notFound();
  const i = BAI.indexOf(b);
  const truoc = BAI[i - 1];
  const sau = BAI[i + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: b.tieuDe,
    description: b.moTa,
    inLanguage: "vi",
    url: `${SITE_URL}/huong-dan/${b.slug}`,
    about: { "@type": "SoftwareApplication", name: "VJ-Vituarl" },
  };

  return (
    <main className="wrap bai-layout">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <aside className="muc-luc-chung" aria-label="Các bài hướng dẫn">
        {NHOM.map((n) => (
          <div key={n}>
            <strong>{n}</strong>
            <ul>
              {BAI.filter((x) => x.nhom === n).map((x) => (
                <li key={x.slug}>
                  <Link href={`/huong-dan/${x.slug}`} aria-current={x.slug === b.slug ? "page" : undefined}>
                    {x.tieuDe}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      <article className="bai">
        <p className="duong-dan">
          <Link href="/">Trang chủ</Link> › <Link href="/huong-dan">Hướng dẫn</Link> › {b.nhom}
        </p>
        <h1>{b.tieuDe}</h1>
        <p className="phu">{b.moTa}</p>

        {b.phan.length > 1 && (
          <nav className="trong-bai" aria-label="Trong bài này">
            <strong>Trong bài này</strong>
            <ol>
              {b.phan.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>{p.tieuDe}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {b.phan.map((p) => (
          <section key={p.id} id={p.id}>
            <h2>
              <a href={`#${p.id}`} className="neo">
                {p.tieuDe}
              </a>
            </h2>
            {p.noiDung}
          </section>
        ))}

        <div className="can-giup">
          <p>
            Làm theo mà chưa được? Nhắn Zalo kèm ảnh chụp màn hình, bên em hướng dẫn trực tiếp hoặc qua Zalo video.
          </p>
          <NutLienHe className="btn nho">Nhắn Zalo hỏi</NutLienHe>
        </div>

        <nav className="truoc-sau" aria-label="Bài trước và bài sau">
          {truoc ? (
            <Link href={`/huong-dan/${truoc.slug}`}>
              <span>← Bài trước</span>
              {truoc.tieuDe}
            </Link>
          ) : (
            <span />
          )}
          {sau && (
            <Link href={`/huong-dan/${sau.slug}`} className="sau">
              <span>Bài sau →</span>
              {sau.tieuDe}
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
