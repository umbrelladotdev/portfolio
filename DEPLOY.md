# Mise en ligne — mbrella.dev

Objectif : site en production sur `mbrella.dev`, en HTTPS, avec le bon canonical.
Compte ~30 minutes, plus la propagation DNS (5 min à quelques heures).

Décision de départ : tu as `mbrella.dev`. `umbrella.dev` n'est pas à toi — on ne
le mentionne nulle part comme URL. La marque affichée reste `umbrella.dev`,
l'URL est `mbrella.dev` : c'est assumé, et le jour où `umbrella.dev` est libre,
la bascule est une variable + une redirection (voir la fin).

---

## 1. Pousser le code sur GitHub

```bash
cd umbrella-dev
git remote add origin https://github.com/umbrelladotdev/umbrella-dev.git
git branch -M main
git push -u origin main
```

Le dépôt doit être créé à vide sur GitHub avant (bouton **New repository**,
sans README ni .gitignore, sinon le push est refusé).

## 2. Déployer sur Vercel

1. vercel.com → **Add New… → Project** → **Import Git Repository**.
2. Sélectionne `umbrella-dev`. Framework détecté : **Next.js**. Ne touche ni
   au build (`next build`) ni à l'output.
3. **Environment Variables** (avant le premier déploiement) :

   | Nom | Valeur |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://mbrella.dev` |
   | `NEXT_PUBLIC_GTM_ID` | *(vide pour l'instant)* |
   | `RESEND_API_KEY` | *(vide pour l'instant)* |
   | `CONTACT_TO` | `umbrelladotdev@gmail.com` |

4. **Deploy**. Le site est en ligne sur `umbrella-dev.vercel.app` en une minute.

> `NEXT_PUBLIC_SITE_URL` est lue **au build**. Si tu la changes plus tard, il faut
> redéployer, sinon les canoniques et le sitemap gardent l'ancienne valeur.

## 2 bis. Déploiement Docker (VPS + Traefik)

Le dépôt contient `Dockerfile`, `docker-compose.yml` et un workflow qui publie
l'image sur GHCR à chaque push sur `main`.

```bash
# sur le VPS
docker login ghcr.io -u umbrelladotdev      # PAT avec read:packages (ou package public)
docker compose pull && docker compose up -d
```

Le compose est déjà étiqueté pour Traefik (routeur `mbrella.dev`, redirection
`www`, port 3000, réseau externe `traefik`). Deux choses à adapter à ton
installation : le nom de l'entrypoint (`websecure`) et du certresolver
(`letsencrypt`) dans les labels.

À savoir : `NEXT_PUBLIC_SITE_URL` et `NEXT_PUBLIC_GTM_ID` sont **figées au
build**. Pour les changer : Settings → Variables sur GitHub (`SITE_URL`,
`GTM_ID`), puis push (ou relancer le workflow) pour reconstruire l'image.

## 3. Brancher le domaine

Dans le projet Vercel → **Settings → Domains** → ajoute :

- `mbrella.dev`
- `www.mbrella.dev`

Vercel affiche alors **les enregistrements DNS à créer**, avec les valeurs
exactes du moment. Deux méthodes :

**A. Déléguer les nameservers (le plus simple, recommandé)**
Chez ton registrar, remplace les nameservers par ceux affichés par Vercel
(généralement `ns1.vercel-dns.com` et `ns2.vercel-dns.com`). Vercel gère alors
tout : apex, www, HTTPS, renouvellement des certificats.

**B. Garder le DNS chez le registrar**
Crée exactement ce que Vercel affiche :

| Type | Nom | Valeur |
|---|---|---|
| A | `@` | *(IP affichée par Vercel — ne pas recopier une IP trouvée ailleurs)* |
| CNAME | `www` | `cname.vercel-dns.com` |

Puis attends la vérification (souvent 2–10 min, jusqu'à 24 h si le TTL est long).

**Ne crée pas** un enregistrement `AAAA` « au cas où », ni un CNAME sur l'apex :
c'est la cause n°1 des domaines qui ne se vérifient jamais.

## 4. Vérifier

```bash
dig +short mbrella.dev
curl -sI https://mbrella.dev | head -5
curl -s https://mbrella.dev/sitemap.xml | head -20
curl -s https://mbrella.dev/robots.txt
```

Attendu : `200`, redirection `www → apex` (ou l'inverse, mais **une seule**
version canonique), certificat valide, sitemap qui liste les 5 études de cas.

## 5. Google Search Console

1. **Ajouter une propriété** → type **Domaine** → `mbrella.dev`.
2. Validation par **enregistrement TXT** chez le registrar.
3. **Sitemaps** → soumettre `https://mbrella.dev/sitemap.xml`.
4. Demander l'indexation de l'accueil et des 5 pages projet.

## 6. Google Tag Manager (quand tu seras prêt à mesurer)

1. Créer un conteneur **Web** sur `mbrella.dev` → copier l'ID `GTM-XXXXXXX`.
2. Vercel → Settings → Environment Variables → `NEXT_PUBLIC_GTM_ID` = cet ID.
3. **Redéployer** (Deployments → ⋯ → Redeploy).
4. Dans GTM : balise GA4 + déclencheurs sur les événements `project_open`,
   `cv_download`, `social_click`, `contact_submit`.

Tant que la variable est vide, aucun script Google n'est chargé — c'est
volontaire : pas de cookie, pas de bannière obligatoire.

## 7. Formulaire de contact

1. Compte Resend → **API Keys** → créer une clé.
2. Vérifier le domaine d'envoi (`mbrella.dev`) chez Resend : ajout de 3
   enregistrements DNS (SPF, DKIM, DMARC) — Resend les affiche.
3. Vercel → `RESEND_API_KEY` = la clé → **redéployer**.
4. Tester l'envoi depuis `/contact`.

Sans clé, le formulaire répond « Le formulaire n'est pas encore actif. Écrivez
directement à … » — c'est le comportement voulu, pas un bug.

## 8. Le jour où `umbrella.dev` est libre

1. L'ajouter comme domaine dans Vercel.
2. Passer `NEXT_PUBLIC_SITE_URL` à `https://umbrella.dev`, redéployer.
3. Dans Vercel → Domains → `mbrella.dev` → **Redirect to** `umbrella.dev` (308).
4. Search Console : ajouter la nouvelle propriété, soumettre le sitemap.
   Les redirections 308 transfèrent l'antériorité ; aucun contenu à réécrire.

---

## Mettre à jour le site

### A. Code, design, pages

```bash
git add -A && git commit -m "…" && git push
```

La CI reconstruit l'image. Sur le VPS : `docker compose pull && docker compose up -d`.
Ou rien du tout si le déploiement automatique est activé (voir plus bas).

### B. Contenu (projets, expériences, distinctions) — aujourd'hui

Le contenu vit dans `content/*.ts`. Modifier un projet, c'est modifier un fichier :
commit → push → rebuild → redéploiement. Trois minutes, mais ça reste un `git push`.

### C. Contenu — après branchement de Sanity

Publier depuis le Studio, sans toucher au dépôt : le webhook `/api/revalidate`
régénère les pages concernées. C'est la raison pour laquelle le CMS est dans le
plan : à partir de là, **une mise à jour de contenu ne redéploie rien**.

### D. Activer le déploiement automatique

Dans le workflow, le job `deploy` est inactif par défaut. Pour l'activer :

| Type | Nom | Valeur |
|---|---|---|
| Secret | `SSH_HOST` | IP ou hostname du VPS |
| Secret | `SSH_USER` | utilisateur de déploiement |
| Secret | `SSH_KEY` | clé privée ed25519 (sans passphrase) |
| Variable | `DEPLOY_PATH` | chemin du `docker-compose.yml` sur le VPS |
| Variable | `DEPLOY_ENABLED` | `true` |

Côté VPS, la clé publique correspondante va dans `~/.ssh/authorized_keys`, et
l'utilisateur doit pouvoir lancer `docker compose` (groupe `docker`).

Sans ça : `docker compose pull && docker compose up -d` à la main après chaque
push. C'est parfaitement acceptable pour un site qui change une fois par mois.

---

## Checklist de sortie

- [ ] `https://mbrella.dev` répond 200
- [ ] `https://www.mbrella.dev` redirige vers une seule version
- [ ] `/sitemap.xml` et `/robots.txt` servent la bonne URL
- [ ] Les 5 études de cas s'ouvrent
- [ ] Le CV se télécharge (`/cv.pdf`)
- [ ] Formulaire testé (succès **et** erreur)
- [ ] Search Console validée + sitemap soumis
- [ ] `NEXT_PUBLIC_SITE_URL` correcte **et** redéploiement fait
