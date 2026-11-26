import Link from "next/link";
import { publishedProjects } from "@/content/projects";

export default function NotFound() {
  return (
    <section style={{ paddingTop: 80 }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="h1p">Cette page n’existe pas.</h1>
        <p className="lead">
          Le lien est peut-être ancien. Voilà les trois derniers travaux — c’est un
          meilleur point de départ qu’un dessin.
        </p>

        <ul className="index" style={{ marginTop: 40 }}>
          {publishedProjects.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link className="row" href={`/travaux/${p.slug}`}>
                <span className="num">→</span>
                <span className="title">{p.title}</span>
                <span className="desc">{p.summary}</span>
                <span className="meta">{p.year}</span>
                <span className="go" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <p style={{ marginTop: 40 }}>
          <Link className="btn btn--ghost" href="/">
            Retour à l’accueil
          </Link>
        </p>
      </div>
    </section>
  );
}
