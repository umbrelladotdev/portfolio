import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Une mission, une collaboration, une équipe à structurer ? Décrivez le projet — réponse sous 48 h ouvrées.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section style={{ paddingTop: 64 }}>
      <div className="wrap grid12">
        <div style={{ gridColumn: "1 / span 6" }}>
          <p className="eyebrow">Contact — 06</p>
          <h1 className="display" style={{ fontSize: "clamp(34px, 4.4vw, 60px)" }}>
            Décrivez le projet. Je vous dis comment je m’y prends.
          </h1>
          <p className="lead" style={{ marginTop: 24 }}>
            Le contexte, l’objectif, l’échéance. Je réponds sous 48 h ouvrées avec
            une première lecture du problème et une estimation.
          </p>

          <a className="mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>

          <div className="socials">
            <a href={site.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <a href={site.cv} download>
              CV (PDF)
            </a>
          </div>
        </div>

        <div style={{ gridColumn: "8 / span 5" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
