export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  client: string;
  confidentiality: "nommé" | "anonymisé" | "sous accord";
  published: boolean;
  categories: string[];
  stack: string[];
  context: string;
  problem: string;
  approach: string;
  outcome: string;
  contribution: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "guinuty",
    title: "Guinuty",
    year: "2024",
    role: "Conception & développement",
    summary:
      "Plateforme de financement participatif : des porteurs présentent un projet, des investisseurs choisissent ceux qu’ils veulent soutenir.",
    client: "Projet personnel",
    confidentiality: "nommé",
    published: true,
    categories: ["Produit", "Frontend"],
    stack: ["React", "Django", "Django REST", "Python"],
    context:
      "En Guinée, un porteur de projet qui cherche un premier financement n’a souvent ni garantie ni historique bancaire. Guinuty propose une autre voie : publier un projet, le rendre lisible, et laisser des investisseurs décider de le soutenir.",
    problem:
      "Les échanges passaient par téléphone et messagerie : le porteur ne savait pas où en était son dossier, l’investisseur n’avait aucun moyen de suivre ce qu’il avait soutenu. Une plateforme qui n’encadre pas le parcours ne rassure personne.",
    approach:
      "Côté serveur, Django porte un modèle unique de projet, de contribution et de statut ; l’API expose ce que chaque espace a le droit de voir. Côté interface, React traite deux parcours distincts — découvrir et soutenir, publier et suivre — avec les mêmes composants.",
    outcome:
      "Publication, contribution et suivi tiennent dans la plateforme, sans sortie vers un autre outil. Le projet n’a pas encore d’usage réel mesuré : techniquement terminé, commercialement à lancer.",
    contribution: [
      "Conception du parcours",
      "Modèle de données",
      "API Django",
      "Interfaces React",
    ],
  },
  {
    slug: "tictac-drive",
    title: "Tictac Drive",
    year: "2024 — 2025",
    role: "Frontend",
    summary:
      "Première plateforme VTC inter-urbaine de Guinée, avec services intégrés de transport et de livraison.",
    client: "Client",
    confidentiality: "anonymisé",
    published: true,
    categories: ["Produit", "Frontend"],
    stack: ["React", "Django", "API REST"],
    context:
      "Le transport inter-urbain en Guinée se réserve encore par téléphone, avec des prix negocies au départ. Tictac Drive veut rendre la réservation lisible : trajet, prix, véhicule, livraison.",
    problem:
      "Deux métiers dans un seul produit — transporter des personnes et livrer des colis — avec des contraintes de temps et de capacité différentes, et des utilisateurs qui n’ont pas tous le même téléphone ni la même connexion.",
    approach:
      "Interfaces React découpées par parcours : réservation, suivi, espace conducteur. Les états de chargement et les erreurs réseau sont traités comme des écrans à part entière, pas comme des cas limites.",
    outcome:
      "Le parcours de réservation et de livraison est couvert de bout en bout. Détail client non publié ici — la fiche complète se présente sur demande.",
    contribution: ["Interfaces React", "Parcours de réservation", "États réseau"],
  },
  {
    slug: "sassitrap",
    title: "SASSITRAP",
    year: "2023",
    role: "Produit · équipe pluridisciplinaire",
    summary:
      "Kit de protection intelligent contre les moustiques, développé pendant l’Orange Summer Challenge 2023.",
    client: "Orange Digital Center",
    confidentiality: "nommé",
    published: true,
    categories: ["Produit", "IoT"],
    stack: ["IoT", "Application mobile"],
    context:
      "Le paludisme reste la première cause de consultation en Guinée. L’Orange Summer Challenge 2023 demandait une réponse concrète, en trois mois, avec une équipe pluridisciplinaire.",
    problem:
      "Prévenir les piqûres ne suffit pas si l’utilisateur ne sait pas quand le risque est le plus élevé ni si son dispositif fonctionne encore.",
    approach:
      "Un kit de protection connecté, avec une application qui rend l’état du dispositif lisible et rappelle les gestes au bon moment. Trois mois de conception, prototypage et démonstration.",
    outcome:
      "3ᵉ prix de l’Orange Summer Challenge 2023. Le prototype a servi de base à la démonstration finale devant le jury.",
    contribution: ["Conception du produit", "Prototype", "Démonstration jury"],
  },
  {
    slug: "ong-jppes",
    title: "Site ONG JPPES Action",
    year: "2024",
    role: "Conception & développement",
    summary:
      "Site institutionnel d’une ONG guinéenne — projet de fin de licence à l’IST de Mamou.",
    client: "ONG JPPES Action",
    confidentiality: "nommé",
    published: true,
    categories: ["Produit"],
    stack: ["HTML/CSS", "JavaScript", "PHP"],
    context:
      "Une ONG locale avait besoin d’une présence en ligne crédible pour présenter ses actions et recevoir des dons.",
    problem:
      "Aucun contenu structuré, aucune identité en ligne : les partenaires ne trouvaient rien de vérifiable à son sujet.",
    approach:
      "Un site simple à maintenir : pages d’actions, présentation de l’équipe, formulaire de contact. Priorité à la lisibilité sur téléphone et à la sobriété.",
    outcome: "Site livré et mis en ligne dans le cadre du projet de fin de licence.",
    contribution: ["Cadrage", "Design", "Intégration"],
  },
  {
    slug: "umbrella-dev",
    title: "umbrella.dev",
    year: "2026",
    role: "Conception, design, développement",
    summary:
      "Ce portfolio : Next.js, contenu structuré, rendu statique et mesure d’audience sans cookie tiers.",
    client: "Projet personnel",
    confidentiality: "nommé",
    published: true,
    categories: ["Produit", "Frontend"],
    stack: ["Next.js", "TypeScript", "Sanity", "Vercel"],
    context:
      "Un portfolio de développeur sert rarement à autre chose qu’à lister des technologies. Celui-ci doit servir à obtenir des missions : montrer la méthode, pas la pile.",
    problem:
      "Écrire un projet demandait de modifier du code, et les portfolios génériques ne distinguent pas un lead frontend d’un débutant.",
    approach:
      "Un système éditorial — titres serif, métadonnées mono, index numéroté — et un contenu structuré en CMS pour publier sans toucher au code.",
    outcome:
      "Site statique, publication autonome, budget de performance tenu. Le code est dans ce dépôt.",
    contribution: ["Concept", "Design system", "Développement", "SEO"],
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const categories = ["Tous", "Produit", "Frontend", "API", "IoT"];
