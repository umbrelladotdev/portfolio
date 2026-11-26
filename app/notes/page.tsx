import { publishedPosts } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Notes",
  description:
    "Notes techniques : architecture frontend, performance, Django. Publiées quand elles sont utiles.",
  path: "/notes",
});

export default function NotesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Écrits — 05</p>
          <h1 className="h1p">Notes</h1>
          <p className="lead">
            Ce que j’apprends en construisant. Publié quand c’est vérifié, pas
            quand c’est à la mode.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 36 }}>
        <div className="wrap">
          {publishedPosts.length === 0 ? (
            <div className="empty">
              <h2>La première note arrive</h2>
              <p>
                Le flux est en place — rédaction, brouillon, publication — mais
                aucune note n’est encore sortie. Pas de page vide pour faire du
                volume : la première sera une vraie note technique, pas un
                article d’annonce.
              </p>
              <p className="mono" style={{ marginTop: 20 }}>
                RSS — /notes/feed.xml
              </p>
            </div>
          ) : (
            <ul className="index">
              {publishedPosts.map((p, i) => (
                <li key={p.slug}>
                  <a className="row" href={`/notes/${p.slug}`}>
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="title">{p.title}</span>
                    <span className="desc">{p.summary}</span>
                    <span className="meta">{p.date}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
