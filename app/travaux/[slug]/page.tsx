import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import { getProject, publishedProjects } from "@/content/projects";
import { pageMeta, creativeWorkJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta({
    title: project.title,
    description: project.summary,
    path: `/travaux/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.published) notFound();

  const index = publishedProjects.findIndex((p) => p.slug === project.slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            creativeWorkJsonLd({
              title: project.title,
              description: project.summary,
              slug: project.slug,
              year: project.year,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Accueil", path: "/" },
              { name: "Travaux", path: "/travaux" },
              { name: project.title, path: `/travaux/${project.slug}` },
            ]),
          ),
        }}
      />

      <div className="wrap">
        <Link className="back" href="/travaux">
          ← Tous les travaux
        </Link>
      </div>

      <section className="page-head" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <p className="eyebrow">
            Projet {String(index + 1).padStart(2, "0")} — Étude de cas ·{" "}
            {project.year}
          </p>
          <h1 className="h1p">{project.title}</h1>
          <p className="lead" style={{ marginTop: 20 }}>
            {project.summary}
          </p>

          <div className="pmeta">
            <div>
              <div className="k">Client</div>
              <div className="v">
                {project.confidentiality === "anonymisé"
                  ? "Client — anonymisé"
                  : project.client}
              </div>
            </div>
            <div>
              <div className="k">Rôle</div>
              <div className="v">{project.role}</div>
            </div>
            <div>
              <div className="k">Stack</div>
              <div className="v">{project.stack.slice(0, 2).join(" · ")}</div>
            </div>
            <div>
              <div className="k">Année</div>
              <div className="v">{project.year}</div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 48 }}>
        <div className="wrap grid12">
          <div className="rail" style={{ gridColumn: "1 / span 7" }}>
            <div className="rail-step">
              <div className="k">01 — Contexte</div>
              <h2>Le point de départ</h2>
              <p>{project.context}</p>
            </div>
            <div className="rail-step">
              <div className="k">02 — Problème</div>
              <h2>Ce qui bloquait</h2>
              <p>{project.problem}</p>
            </div>
            <div className="rail-step">
              <div className="k">03 — Approche</div>
              <h2>Les décisions prises</h2>
              <p>{project.approach}</p>
            </div>
            <div className="rail-step" style={{ paddingBottom: 8 }}>
              <div className="k">04 — Bilan</div>
              <h2>Ce qui reste vrai</h2>
              <p>{project.outcome}</p>
            </div>
          </div>

          <aside style={{ gridColumn: "9 / span 4" }}>
            <div className="aside-block">
              <div className="k">Stack</div>
              <div className="tags">
                {project.stack.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="aside-block">
              <div className="k">Contribution</div>
              <ul>
                {project.contribution.map((c) => (
                  <li key={c}>
                    <span className="i">→</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aside-block">
              <div className="k">Confidentialité</div>
              <ul>
                <li>
                  <span className="i">·</span>
                  {project.confidentiality === "nommé"
                    ? "Client nommé, publication autorisée"
                    : project.confidentiality === "anonymisé"
                      ? "Client anonymisé — détail sur demande"
                      : "Publication sous accord"}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <div className="wrap">
        <Link className="next-project" href={`/travaux/${next.slug}`}>
          <div>
            <div className="mono" style={{ marginBottom: 10 }}>
              Projet suivant
            </div>
            <div className="h3">{next.title}</div>
          </div>
          <span style={{ color: "var(--accent)", display: "flex" }}>
            <ArrowRight size={26} />
          </span>
        </Link>
      </div>
    </>
  );
}
