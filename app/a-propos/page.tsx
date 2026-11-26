import { experiences, skills, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "À propos",
  description:
    "Ingénieur logiciel à Conakry. Ce que je prends en charge, comment je travaille, et le parcours qui explique la suite.",
  path: "/a-propos",
  type: "profile",
});

export default function AboutPage() {
  return (
    <section style={{ paddingTop: 56 }}>
      <div className="wrap grid12">
        <div style={{ gridColumn: "1 / span 4" }}>
          <div className="portrait" aria-hidden="true" />
          <p className="mono" style={{ marginTop: 12 }}>
            Photo à fournir — 1600 × 2000 px
          </p>
        </div>

        <div style={{ gridColumn: "6 / span 7" }}>
          <p className="eyebrow">À propos — 02</p>
          <h1 className="display" style={{ fontSize: "clamp(34px, 4vw, 56px)", marginBottom: 28 }}>
            Je construis des produits, et les équipes qui les tiennent.
          </h1>

          <p className="body">
            <strong style={{ color: "var(--text)", fontWeight: 500 }}>
              Ingénieur logiciel à Conakry
            </strong>
            , je travaille sur des applications web de bout en bout : interfaces,
            architecture frontend, APIs. Aujourd’hui Lead Team Frontend chez Nimba
            Solution, j’ai pris la responsabilité de ce qui est livré — le standard,
            la revue, la cohérence.
          </p>
          <p className="body">
            Ce qui m’intéresse n’est pas la démonstration technique, mais la tenue
            dans le temps : un code qu’un autre développeur reprend sans peur, une
            interface qui reste rapide avec de vrais utilisateurs, une décision
            qu’on peut expliquer six mois plus tard.
          </p>
          <p className="body">
            Je m’intéresse aussi à la cybersécurité, à l’intelligence artificielle,
            à la data et à l’IoT — des terrains où la même exigence s’applique :
            comprendre le système avant d’en ajouter une couche.
          </p>

          <div style={{ marginTop: 30, borderTop: "1px solid var(--line-soft)", paddingTop: 20 }}>
            <span className="mono">Centres d’intérêt professionnels</span>
            <div className="tags" style={{ marginTop: 12 }}>
              <span className="tag">Cybersécurité</span>
              <span className="tag">Intelligence artificielle</span>
              <span className="tag">Data Science</span>
              <span className="tag">IoT</span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="grid12" style={{ marginTop: 64 }}>
          <div style={{ gridColumn: "1 / span 5" }}>
            <h2 className="h2" style={{ marginBottom: 8 }}>
              Compétences
            </h2>
          </div>
          <div style={{ gridColumn: "6 / span 7" }}>
            {skills.map((group) => (
              <div key={group.family} style={{ marginBottom: 22 }}>
                <div className="mono" style={{ marginBottom: 8 }}>
                  {group.family}
                </div>
                <div className="tags">
                  {group.items.map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <p className="body" style={{ marginTop: 8 }}>
              Ces technologies sont celles que j’utilise en production. La liste
              complète des expériences est sur la page{" "}
              <a href="/parcours" style={{ color: "var(--accent)" }}>
                Parcours
              </a>
              .
            </p>
          </div>
        </div>

        <div className="timeline" style={{ marginTop: 64 }}>
          <div className="grid12" style={{ marginBottom: 28 }}>
            <div style={{ gridColumn: "1 / span 5" }}>
              <h2 className="h2">Parcours</h2>
            </div>
            <div style={{ gridColumn: "6 / span 7" }}>
              <p className="body" style={{ margin: 0 }}>
                Les étapes qui expliquent la suite — pas une liste de technologies.
              </p>
            </div>
          </div>

          {experiences.map((e) => (
            <div className={`tl-row${e.current ? " now" : ""}`} key={e.role + e.org}>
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
      </div>

      <p className="mono" style={{ display: "none" }}>
        {site.name}
      </p>
    </section>
  );
}
