import Link from "next/link";
import ProjectRow from "@/components/ProjectRow";
import { categories, publishedProjects } from "@/content/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Travaux",
  description:
    "Cinq projets qui montrent la méthode : du cadrage au code livré. Crowdfunding, VTC, IoT, sites institutionnels.",
  path: "/travaux",
});

export default async function TravauxPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const active = categories.includes(type ?? "") ? (type as string) : "Tous";

  const list =
    active === "Tous"
      ? publishedProjects
      : publishedProjects.filter((p) => p.categories.includes(active));

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Index · 2023 — 2026</p>
          <h1 className="h1p">Travaux</h1>
          <p className="lead">
            Cinq projets qui montrent comment je travaille : du cadrage au code
            livré. Certains sont des produits, d’autres des missions client —
            filtrer par nature de contribution.
          </p>

          <div className="filters" role="navigation" aria-label="Filtrer les projets">
            {categories.map((c) => {
              const isActive = c === active;
              const href = c === "Tous" ? "/travaux" : `/travaux?type=${encodeURIComponent(c)}`;
              return (
                <Link
                  key={c}
                  href={href}
                  className="chip"
                  aria-current={isActive ? "true" : undefined}
                >
                  {c}
                  {c === "Tous" ? ` ${publishedProjects.length}` : ""}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <ul className="index">
            {list.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </ul>
          {list.length === 0 ? (
            <p className="body" style={{ padding: "32px 0" }}>
              Aucun projet dans cette catégorie pour l’instant.
            </p>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="wrap grid12">
          <div style={{ gridColumn: "1 / span 5" }}>
            <p className="eyebrow">Méthode</p>
            <h2 className="h2" style={{ maxWidth: "14ch" }}>
              Chaque projet suit la même discipline.
            </h2>
          </div>
          <div style={{ gridColumn: "6 / span 7" }}>
            <p className="body" style={{ margin: 0, maxWidth: "58ch" }}>
              Un cadrage écrit avant la première ligne de code, une maquette
              validée, un découpage en lots livrables, puis une revue de code
              systématique. La documentation reste dans le dépôt, pas dans une
              tête.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
