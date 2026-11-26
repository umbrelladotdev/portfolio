# umbrella.dev — portfolio

Site statique Next.js (App Router) + contenu typé. Direction « La Ligne » :
encre / ivoire / émeraude, Instrument Serif + Instrument Sans + IBM Plex Mono.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Node ≥ 20.9.

## Structure

```
app/            routes (App Router), sitemap, robots, OG image, action contact
components/     Nav, Footer, ProjectRow, ContactForm, icônes
content/        projets, expériences, formation, distinctions, posts (source typée)
lib/seo.ts      métadonnées, canoniques, JSON-LD (Person, CreativeWork, Breadcrumb)
public/fonts    webfonts auto-hébergées + fonts.css
```

## Contenu

Aujourd'hui : `content/*.ts`, typé. Publier = éditer le fichier + commit.
C'est volontairement une interface stable : brancher Sanity remplace les imports
par des requêtes, sans toucher aux pages.

Champs `project` prévus pour les missions client :
`client`, `confidentiality` (`nommé` | `anonymisé` | `sous accord`), `published`.
**Règle : pas de publication sans autorisation client.**

## Variables d'environnement

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canonique (défaut `https://mbrella.dev`) |
| `NEXT_PUBLIC_GTM_ID` | conteneur GTM — aucun script chargé si vide |
| `RESEND_API_KEY` | envoi du formulaire ; sans clé, le formulaire l'annonce |
| `CONTACT_TO` | destinataire (défaut : email du site) |

## À brancher ensuite

1. Sanity : schémas `project`, `experience`, `award`, `post`, `siteSettings` +
   webhook `/api/revalidate` (à créer).
2. GTM : conteneur + événements `project_open`, `cv_download`, `social_click`,
   `contact_submit`, `filter_use`.
3. `public/cv.pdf` : remplacer par le CV définitif.
4. Portrait 4:5 dans `app/a-propos/page.tsx` (composant `.portrait`).

## Déploiement

Vercel : import du dépôt, `NEXT_PUBLIC_SITE_URL` renseignée, domaine
`mbrella.dev`, `umbrella.dev` redirigé en 301 le jour où il est disponible.
