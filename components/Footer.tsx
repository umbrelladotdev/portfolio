import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2 className="h2">Une mission à cadrer, un produit à livrer&nbsp;?</h2>
        <p className="lead" style={{ marginTop: 22 }}>
          Architecture frontend, applications web, encadrement d’équipe. Je réponds
          sous 48&nbsp;h — basé à Conakry, je travaille avec des équipes en Afrique de
          l’Ouest et à distance.
        </p>

        <div className="footer-grid">
          <div>
            <div className="k">Email</div>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          </div>
          <div>
            <div className="k">Réseaux</div>
            <a href={site.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
          </div>
          <div>
            <div className="k">Documents</div>
            <a href={site.cv} download>
              CV (PDF)
            </a>
            <Link href="/contact">Écrire un message</Link>
          </div>
        </div>

        <div className="colophon">
          <span className="mono">© {new Date().getFullYear()} {site.name}</span>
          <span className="mono">Conakry · 9.6412° N, 13.5784° O</span>
        </div>
      </div>
    </footer>
  );
}
