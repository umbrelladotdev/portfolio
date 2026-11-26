import { awards } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Distinctions",
  description:
    "Prix et compétitions : cybersécurité, innovation, hackathon data — 2023.",
  path: "/distinctions",
});

export default function DistinctionsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Reconnaissances — 04</p>
          <h1 className="h1p">Distinctions</h1>
          <p className="lead">
            Trois compétitions, trois podiums la même année. Ce ne sont pas des
            diplômes : ce sont des problèmes résolus en équipe, sous contrainte de
            temps.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <ul className="index">
            {awards.map((a, i) => (
              <li key={a.title}>
                <div className="row" style={{ gridTemplateColumns: "58px 1fr 220px 120px" }}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="title" style={{ display: "block" }}>
                      {a.title}
                    </span>
                    <span className="desc">{a.note}</span>
                  </span>
                  <span className="meta" style={{ textAlign: "left" }}>
                    {a.org}
                  </span>
                  <span className="meta">{a.rank} · {a.year}</span>
                </div>
              </li>
            ))}
          </ul>

          <p className="body" style={{ marginTop: 40, maxWidth: "62ch" }}>
            Aucune certification technique n’est affichée ici : je n’en ai pas qui
            mérite d’être mise en avant. Les compétences se jugent sur les projets,
            pas sur un badge.
          </p>
        </div>
      </section>
    </>
  );
}
