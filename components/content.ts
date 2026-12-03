export type Locale = "fr" | "en";
export type Text = Record<Locale, string>;
type List = Record<Locale, string[]>;

export const EMAIL = "landrytido727@gmail.com";
export const LINKEDIN = "https://linkedin.com/in/landry-tido-atikeng";
export const GITHUB = "https://github.com/Landrytido";

export const pageTitle: Text = {
  fr: "Landry Tido | Analyste fonctionnel junior et développeur full-stack",
  en: "Landry Tido | Junior functional analyst and full-stack developer",
};

export const navItems: { id: string; label: Text }[] = [
  { id: "projects", label: { fr: "Projets", en: "Projects" } },
  { id: "experience", label: { fr: "Expérience", en: "Experience" } },
  { id: "skills", label: { fr: "Compétences", en: "Skills" } },
  { id: "education", label: { fr: "Formation", en: "Education" } },
  { id: "contact", label: { fr: "Contact", en: "Contact" } },
];

export const tfe: {
  title: Text;
  summary: Text;
  modules: List;
  steps: { title: Text; text: Text }[];
  stack: string;
} = {
  title: { fr: "My Web Companion, mon TFE", en: "My Web Companion, final-year project" },
  summary: {
    fr: "Une refonte en version réduite de l'application de mon stage, réalisée seul, sans réutiliser son code ni son schéma.",
    en: "A smaller solo rebuild of my internship application, without reusing its code or schema.",
  },
  modules: {
    fr: ["Notes", "Tâches", "Calendrier", "Liens", "Labels", "Bloc-notes", "Outils", "Authentification"],
    en: ["Notes", "Tasks", "Calendar", "Links", "Labels", "Notepad", "Tools", "Authentication"],
  },
  steps: [
    {
      title: { fr: "Cadrer le besoin", en: "Framing the need" },
      text: {
        fr: "Réunir les outils du quotidien dans une seule application. J'ai gardé les modules essentiels de la version d'origine.",
        en: "Bring everyday tools together in one application. I kept the essential modules of the original version.",
      },
    },
    {
      title: { fr: "Modéliser", en: "Modelling" },
      text: {
        fr: "Analyse UML puis conception de la base de données. Chaque utilisateur possède ses données, et une note peut exister sans carnet.",
        en: "UML analysis, then database design. Each user owns their data, and a note can exist without a notebook.",
      },
    },
    {
      title: { fr: "Sécuriser", en: "Securing" },
      text: {
        fr: "J'ai configuré Spring Security et JWT. Les services vérifient que la ressource appartient à l'utilisateur, sinon ils lèvent une AccessDeniedException.",
        en: "I set up Spring Security and JWT. Services check that the resource belongs to the user, otherwise they throw an AccessDeniedException.",
      },
    },
    {
      title: { fr: "Mettre en ligne", en: "Deploying" },
      text: {
        fr: "Il a fallu gérer MySQL en production avec des profils dev et prod, autoriser Vercel dans le CORS et accorder le format des dates.",
        en: "This meant running MySQL in production with dev and prod profiles, allowing Vercel through CORS and aligning date formats.",
      },
    },
  ],
  stack: "Java 21 · Spring Boot 3.3 · Spring Data JPA · API REST · MySQL 8 · React · TypeScript",
};

export const aegc = {
  title: { fr: "Plateforme web AEGC", en: "AEGC web platform" },
  summary: {
    fr: "La plateforme en ligne de l'Association des Économistes et Gestionnaires du Cameroun.",
    en: "The live platform of the Association of Economists and Managers of Cameroon.",
  },
  features: {
    fr: ["Gestion des membres", "Cotisations validées par un admin", "Working papers à plusieurs rôles", "Activités et dashboard admin"],
    en: ["Member management", "Membership fees validated by an admin", "Multi-role working papers", "Activities and admin dashboard"],
  },
  repec: {
    fr: "Intégration RePEc : un premier article indexé sur EconPapers le 19 novembre 2026.",
    en: "RePEc integration: a first article indexed on EconPapers on 19 November 2026.",
  },
  stack: "React (Vite) · Node.js · Express · MongoDB · JWT · Docker",
  link: { href: "https://aegc-web.com/home", label: { fr: "Voir le site de l'AEGC", en: "Visit the AEGC website" } },
};

export const otherProjects: {
  title: Text;
  description: Text;
  stack: string;
  image?: string;
  links?: { href: string; label: string }[];
}[] = [
  {
    title: { fr: "Site du restaurant O'CONTINENG", en: "O'CONTINENG restaurant website" },
    description: {
      fr: "Site bilingue avec menu en PDF et réservation par WhatsApp.",
      en: "Bilingual website with a PDF menu and booking through WhatsApp.",
    },
    stack: "React · TypeScript · Tailwind CSS · Framer Motion",
    image: "/images/OContineng.png",
    links: [
      { href: "https://o-continent.vercel.app/", label: "Demo" },
      { href: "https://github.com/Landrytido/O-CONTINENT", label: "Code" },
    ],
  },
  {
    title: { fr: "Boutique de t-shirts", en: "T-shirt shop" },
    description: {
      fr: "Projet universitaire : gestion des produits et des commandes.",
      en: "University project: product and order management.",
    },
    stack: "React · Spring Boot · MySQL · JWT",
    image: "/images/Tshirt.png",
  },
  {
    title: { fr: "Réservation de terrains de tennis", en: "Tennis court booking" },
    description: {
      fr: "Réservation en ligne avec gestion des créneaux horaires.",
      en: "Online booking with time slot management.",
    },
    stack: "HTML · CSS · Bootstrap · Spring Boot",
    image: "/images/Tennis.png",
  },
  {
    title: { fr: "Feuilles de temps", en: "Time sheets" },
    description: {
      fr: "Projet universitaire : suivi du temps de travail des employés.",
      en: "University project: employee time tracking.",
    },
    stack: "Java · Spring Boot · Thymeleaf · React",
    image: "/images/TempsEmployes.png",
  },
];

export const internship = {
  title: { fr: "Stage en développement full-stack", en: "Full-stack development internship" },
  company: "HDM Network ASBL",
  period: {
    fr: "3 février au 25 avril 2025 · Télétravail",
    en: "3 February to 25 April 2025 · Remote",
  },
  summary: {
    fr: "J'ai rejoint une équipe sur un projet existant, My Web Companion. Je travaillais sur tickets, avec daily scrums, code reviews, Jira et GitHub.",
    en: "I joined a team working on an existing project, My Web Companion. I worked on tickets, with daily stand-ups, code reviews, Jira and GitHub.",
  },
  contributions: {
    fr: [
      "Chronomètre et compte à rebours",
      "Météo avec l'API OpenWeatherMap",
      "Mails secondaires dans le calendrier avec l'API Google Calendar",
      "Barre de widgets configurable",
    ],
    en: [
      "Stopwatch and countdown timer",
      "Weather using the OpenWeatherMap API",
      "Secondary email addresses in the calendar using the Google Calendar API",
      "Configurable widget bar",
    ],
  },
  stack: "NestJS · GraphQL · Prisma · PostgreSQL · React · TypeScript · Apollo Client",
  link: {
    href: "https://www.mywebcompanion.com/",
    label: { fr: "Voir l'application de HDM Network", en: "Visit HDM Network's application" },
  },
};

export const skillGroups: { title: Text; items: Text }[] = [
  {
    title: { fr: "Analyse", en: "Analysis" },
    items: { fr: "Analyse fonctionnelle, UML", en: "Functional analysis, UML" },
  },
  {
    title: { fr: "Développement", en: "Development" },
    items: {
      fr: "Java, Spring Boot, React, TypeScript, MySQL, API REST, JWT, Git",
      en: "Java, Spring Boot, React, TypeScript, MySQL, REST APIs, JWT, Git",
    },
  },
  {
    title: { fr: "Utilisés en stage", en: "Used in my internship" },
    items: { fr: "NestJS, GraphQL, Prisma", en: "NestJS, GraphQL, Prisma" },
  },
  {
    title: { fr: "Langues", en: "Languages" },
    items: {
      fr: "Français (langue maternelle), anglais (B1), néerlandais (A2, en progression), allemand (notions)",
      en: "French (native), English (B1), Dutch (A2, improving), German (basics)",
    },
  },
];

export const education: { title: Text; school: string; period: Text; detail?: Text }[] = [
  {
    title: {
      fr: "Master 1 en Architecture des Systèmes Informatiques (MASI)",
      en: "Master 1 in IT Systems Architecture (MASI)",
    },
    school: "Henallux, Namur",
    period: { fr: "Depuis septembre 2026", en: "Since September 2026" },
    detail: {
      fr: "Architecture logicielle, réseaux, sécurité, systèmes distribués, Big Data et cryptographie.",
      en: "Software architecture, networking, security, distributed systems, Big Data and cryptography.",
    },
  },
  {
    title: { fr: "Bachelier en Informatique de Gestion", en: "Bachelor in Business Computing" },
    school: "EAFC Uccle",
    period: { fr: "2022-2026", en: "2022-2026" },
  },
  {
    title: {
      fr: "Optique optométrie, avant ma réorientation vers l'informatique",
      en: "Optics and optometry, before switching to IT",
    },
    school: "CESNA, Namur",
    period: { fr: "2021-2022", en: "2021-2022" },
  },
];
