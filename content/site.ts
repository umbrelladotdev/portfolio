export const site = {
  name: "Mamadou Moustapha Diallo",
  brand: "umbrella.dev",
  role: "Software Engineer — Technical Lead",
  email: "umbrelladotdev@gmail.com",
  phone: "+224 625 126 703",
  location: "Conakry, Guinée",
  timezone: "UTC+0",
  github: "https://github.com/umbrelladotdev",
  linkedin: "https://www.linkedin.com/in/moustaphaotf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mbrella.dev",
  description:
    "Ingénieur logiciel à Conakry. Applications web de bout en bout — architecture, interfaces, APIs — et encadrement des équipes qui les livrent.",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  cv: "/cv.pdf",
};

export type Experience = {
  role: string;
  org: string;
  start: string;
  end: string;
  place: string;
  summary: string;
  current?: boolean;
  kind: "pro" | "associatif" | "formation";
};

export const experiences: Experience[] = [
  {
    role: "Lead Team Frontend",
    org: "Nimba Solution",
    start: "Mai 2024",
    end: "aujourd’hui",
    place: "Conakry, Guinée",
    summary:
      "Recruté en stage, passé lead : encadrement de l’équipe frontend, cohérence technique des projets, conception et développement d’applications web.",
    current: true,
    kind: "pro",
  },
  {
    role: "Stagiaire — Orange Summer Challenge",
    org: "Orange Digital Center",
    start: "Juil. 2023",
    end: "Oct. 2023",
    place: "Conakry, Guinée",
    summary:
      "Trois mois en équipe pluridisciplinaire sur SASSITRAP, un kit de protection intelligent contre les moustiques.",
    kind: "pro",
  },
  {
    role: "Lead",
    org: "Google Developer Student Clubs",
    start: "Juil. 2023",
    end: "Juil. 2024",
    place: "Mamou, Guinée",
    summary:
      "Animation de la communauté étudiante : formations, ateliers, environnement d’apprentissage pour les membres.",
    kind: "associatif",
  },
  {
    role: "Co-organisateur",
    org: "IndabaX Guinée",
    start: "Janv. 2024",
    end: "aujourd’hui",
    place: "Guinée",
    summary:
      "Organisation de l’événement national autour de l’intelligence artificielle et de la data.",
    current: true,
    kind: "associatif",
  },
  {
    role: "Formateur",
    org: "Club des Jeunes Programmeurs",
    start: "Mai 2023",
    end: "aujourd’hui",
    place: "Guinée",
    summary: "Initiation à la programmation pour des jeunes, en ateliers pratiques.",
    current: true,
    kind: "associatif",
  },
];

export type Education = {
  title: string;
  org: string;
  start: string;
  end: string;
  place: string;
  detail: string;
};

export const education: Education[] = [
  {
    title: "Licence en génie informatique",
    org: "Institut Supérieur de Technologie de Mamou",
    start: "Févr. 2021",
    end: "Juin 2024",
    place: "Mamou, Guinée",
    detail:
      "Projet de fin d’études : site web de l’ONG JPPES Action.",
  },
  {
    title: "École d’été en intelligence artificielle",
    org: "Fondation Vallet",
    start: "Juil. 2024",
    end: "Août 2026",
    place: "Bénin",
    detail:
      "Boursier : robotique, intelligence artificielle et travail en équipe internationale.",
  },
  {
    title: "Baccalauréat unique",
    org: "Groupe Scolaire Williams Macauley",
    start: "2017",
    end: "2020",
    place: "Pita, Guinée",
    detail: "",
  },
];

export type Award = {
  rank: string;
  title: string;
  org: string;
  year: string;
  note: string;
};

export const awards: Award[] = [
  {
    rank: "2ᵉ prix",
    title: "Prix cybersécurité",
    org: "Forum de Conakry",
    year: "2023",
    note: "Compétition nationale de cybersécurité.",
  },
  {
    rank: "3ᵉ prix",
    title: "Orange Summer Challenge",
    org: "Orange Digital Center",
    year: "2023",
    note: "Projet SASSITRAP — kit de protection intelligent.",
  },
  {
    rank: "3ᵉ prix",
    title: "Hackathon",
    org: "IndabaX Guinée",
    year: "2023",
    note: "Hackathon data et intelligence artificielle.",
  },
];

export const skills = [
  { family: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML/CSS"] },
  { family: "Backend", items: ["Django", "Django REST", "Node.js", "Laravel", "Python"] },
  { family: "Systèmes", items: ["Linux", "Windows", "Git"] },
];
