import Link from "next/link";
import ProjectRow from "@/components/ProjectRow";
import { ArrowUpRight } from "@/components/icons";
import { publishedProjects } from "@/content/projects";
import { awards } from "@/content/site";
import { personJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Engineer — architecture, production, encadrement",
  description:
    "Ingénieur logiciel à Conakry : applications web de bout en bout — architecture, interfaces, APIs — et encadrement des équipes qui les livrent.",
  path: "/",
  type: "profile",
});

const expertise = [
  {
    title: "Architecture frontend",
    text: "Découpage, composants, design system. Une base qui reste lisible quand l’équipe grandit.",
  },
  {
    title: "Produits web",
    text: "React et Next.js en production : rendu serveur, cache, SEO technique, performance.",
  },
  {
    title: "API & intégration",
    text: "Django et Node.js. Modélisation, contrats d’API, authentification, temps réel.",
  },
  {
    title: "Encadrement",
    text: "Revue de code, standards partagés, montée en compétence des développeurs.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <section className="hero">
        <div className="wrap grid12">
          <div className="hero-copy">
            <p className="eyebrow">Software engineer — Conakry, Guinée</p>
            <h1 className="display">
              Je conçois des produits numériques, de l’
              <em style={{ color: "var(--accent)" }}>architecture</em> à la
              livraison.
            </h1>
            <p className="lead">
              Ingénieur logiciel, basé à Conakry. Je prends en charge des
              applications web de bout en bout — architecture, interfaces, APIs —
              et je supervise les équipes qui les mettent en production.
            </p>
            <div className="hero-actions">
              <Link className="btn btn--solid" href="/travaux">
                Voir les travaux <ArrowUpRight size={12} />
              </Link>
              <a className="btn btn--ghost" href="/cv.pdf" download>
                Télécharger le CV
              </a>
            </div>
          </div>

          <aside className="card">
            <div className="card-head">
              <span>Fiche profil</span>
              <span className="status">Disponible</span>
            </div>
            <dl className="card-body">
              <div className="card-row">
                <dt>Rôle</dt>
                <dd>
                  Software Engineer <span>—</span> Technical Lead
                </dd>
              </div>
              <div className="card-row">
                <dt>Base</dt>
                <dd>
                  Conakry, Guinée <span>· UTC+0</span>
                </dd>
              </div>
              <div className="card-row">
                <dt>Structure</dt>
                <dd>Nimba Solution</dd>
              </div>
              <div className="card-row">
                <dt>Périmètre</dt>
                <dd>Produit · Architecture · API · Encadrement</dd>
              </div>
              <div className="card-row">
                <dt>Stack</dt>
                <dd>Next.js · React · Django · Node</dd>
              </div>
            </dl>
            <div className="card-foot">
              <span>9.6412° N, 13.5784° O</span>
              <span>
                Portfolio <b style={{ color: "var(--muted)" }}>2026</b>
              </span>
            </div>
          </aside>
        </div>

        <div className="wrap">
          <div className="awards-strip">
            <div className="grid12">
              {awards.map((a) => (
                <div className="award-cell" key={a.title}>
                  <span className="rank">{a.rank}</span>
                  <span className="what">
                    <b>{a.org}</b>
                    {a.title} — {a.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">Travaux sélectionnés</h2>
            <Link className="more" href="/travaux">
              Tout voir — {publishedProjects.length} projets
            </Link>
          </div>
          <ul className="index">
            {publishedProjects.slice(0, 3).map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid12">
          <div style={{ gridColumn: "1 / span 4" }}>
            <p className="eyebrow">Expertise</p>
            <h2 className="h2" style={{ maxWidth: "12ch" }}>
              Ce que je prends en charge.
            </h2>
          </div>
          <div className="expertise" style={{ gridColumn: "5 / span 8" }}>
            <div>
              {expertise.slice(0, 2).map((e, i) => (
                <div className="exp-item" key={e.title}>
                  <span className="n">0{i + 1}</span>
                  <div>
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div>
              {expertise.slice(2).map((e, i) => (
                <div className="exp-item" key={e.title}>
                  <span className="n">0{i + 3}</span>
                  <div>
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
