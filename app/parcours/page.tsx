import { education, experiences, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Parcours",
  description:
    "Expériences professionnelles, engagements associatifs et formation — de Mamou à Conakry.",
  path: "/parcours",
});

const groups = [
  { kind: "pro" as const, label: "Expériences professionnelles" },
  { kind: "associatif" as const, label: "Engagements" },
];

export default function ParcoursPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Expériences — 03</p>
          <h1 className="h1p">Parcours</h1>
          <p className="lead">
            Cinq ans entre l’université de Mamou, les compétitions et la
            production. Le fil : prendre la responsabilité de ce qui est livré.
          </p>
          <div style={{ marginTop: 24 }}>
            <a className="btn btn--ghost" href={site.cv} download>
              Télécharger le CV (PDF)
            </a>
          </div>
        </div>
      </section>

      <div className="wrap">
        {groups.map((g) => (
          <div className="timeline" key={g.kind}>
            <h2 className="h2" style={{ fontSize: 28, marginBottom: 26 }}>
              {g.label}
            </h2>
            {experiences
              .filter((e) => e.kind === g.kind)
              .map((e) => (
                <div
                  className={`tl-row${e.current ? " now" : ""}`}
                  key={e.role + e.org}
                >
                  <div className="yr">
                    {e.start} — {e.end}
                  </div>
                  <div className="role">
                    <b>{e.role}</b> — {e.org}
                    <span>{e.summary}</span>
                  </div>
                  <div className="org">{e.place}</div>
                </div>
              ))}
          </div>
        ))}

        <div className="timeline">
          <h2 className="h2" style={{ fontSize: 28, marginBottom: 26 }}>
            Formation
          </h2>
          {education.map((e) => (
            <div className="tl-row" key={e.title}>
              <div className="yr">
                {e.start} — {e.end}
              </div>
              <div className="role">
                <b>{e.title}</b> — {e.org}
                {e.detail ? <span>{e.detail}</span> : null}
              </div>
              <div className="org">{e.place}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
