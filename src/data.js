// Données du portfolio — source : github.com/nexos20lv (dépôts originaux uniquement)

export const PROFILE = {
  name: "Pierre Bouteman",
  alias: "NeXoS_20",
  github: "https://github.com/nexos20lv",
  discord: "https://discord.com/users/1545915805374357536",
  discordName: "NeXoS_20",
};

export const CATEGORIES = ["web", "desktop", "system", "hardware"];

export const PROJECTS = [
  {
    num: "01",
    slug: "nexshare",
    name: "NexShare",
    badge: { fr: "P2P & WebRTC", en: "P2P & WebRTC" },
    categories: ["web"],
    stack: ["JavaScript", "WebRTC", "HTML5", "CSS3"],
    desc: {
      fr: "Transfert direct de fichiers entre appareils via WebRTC, avec code de partage et QR code.",
      en: "Direct peer-to-peer file transfer over WebRTC, with share code and QR code.",
    },
    details: {
      fr: "Application web axée sur la confidentialité. Les fichiers voyagent directement d’un appareil à l’autre, sans serveur central de stockage. Le partage passe par un code unique ou un QR code.",
      en: "Privacy-first web application. Files travel directly from one device to another, with no central storage server. Sharing uses a unique code or a QR code.",
    },
    github: "https://github.com/nexos20lv/NexShare",
  },
  {
    num: "02",
    slug: "home-assistant-desktop",
    name: "Home Assistant Desktop",
    badge: { fr: "Application bureau", en: "Desktop app" },
    categories: ["desktop"],
    stars: 51,
    stack: ["Electron", "JavaScript", "Home Assistant", "REST API"],
    desc: {
      fr: "Client de bureau natif pour Home Assistant : télémétrie matérielle, multi-serveurs et failover automatique.",
      en: "Native desktop client for Home Assistant: hardware telemetry, multi-server profiles and automatic failover.",
    },
    details: {
      fr: "Application Electron multiplateforme (Windows, macOS, Linux). Elle remonte en direct la télémétrie de la machine (CPU, RAM, batterie, application active, micro) vers Home Assistant, gère plusieurs instances et bascule automatiquement entre URL locale et distante.",
      en: "Cross-platform Electron app (Windows, macOS, Linux). It reports live machine telemetry (CPU, RAM, battery, active app, microphone) to Home Assistant, manages several instances and automatically fails over between local and remote URLs.",
    },
    github: "https://github.com/nexos20lv/Home-Assistant-Desktop",
  },
  {
    num: "03",
    slug: "noyau",
    name: "NOYAU",
    badge: { fr: "Console de développement", en: "Developer console" },
    categories: ["web", "system"],
    stars: 1,
    stack: ["React", "Node.js", "SQLite", "Docker", "REST API"],
    desc: {
      fr: "Tableau de bord personnel : projets, tâches, notes, clés API et API REST pour agents IA.",
      en: "Personal dashboard: projects, tasks, notes, API keys and a REST API for AI agents.",
    },
    details: {
      fr: "Application auto-hébergée en Node.js et SQLite (mode WAL). Elle réunit les projets, un tableau de tâches, des notes Markdown, des clés API, des webhooks et un journal d’audit. Une API REST permet aux agents IA de piloter la console. Distribuée en image Docker.",
      en: "Self-hosted Node.js and SQLite (WAL) application. It gathers projects, a task board, Markdown notes, API keys, webhooks and an audit log. A REST API lets AI agents drive the console. Shipped as a Docker image.",
    },
    image: "/projects/noyau.png",
    github: "https://github.com/nexos20lv/noyau",
  },
  {
    num: "04",
    slug: "nxsbotdeploydash",
    name: "NxsBotDeployDash",
    badge: { fr: "Plateforme full-stack", en: "Full-stack platform" },
    categories: ["web", "system"],
    stack: ["React", "Node.js", "Express", "Python", "WebSockets", "PM2"],
    desc: {
      fr: "Panneau d’hébergement et de supervision de bots Node.js et Python, en temps réel via WebSockets.",
      en: "Control panel to host and monitor Node.js and Python bots, in real time over WebSockets.",
    },
    details: {
      fr: "Interface d’administration complète : déploiement, gestion des logs et supervision des processus. La plateforme orchestre des environnements Node.js et Python, gère le cycle de vie des applications avec PM2 et communique en temps réel via WebSockets.",
      en: "Complete admin interface: deployment, log management and process monitoring. The platform orchestrates Node.js and Python environments, manages app lifecycles with PM2 and communicates in real time over WebSockets.",
    },
    github: "https://github.com/nexos20lv/NxsBotDeployDash",
  },
  {
    num: "05",
    slug: "pov",
    name: { fr: "POV — Afficheur holographique", en: "POV — Holographic display" },
    badge: { fr: "Hardware & embarqué", en: "Hardware & embedded" },
    categories: ["hardware"],
    stack: ["Raspberry Pi", "Python", "Effet Hall", "Impression 3D", "CAO"],
    desc: {
      fr: "Afficheur rotatif à hélice LED qui projette des visuels dans l’air par persistance rétinienne.",
      en: "Rotary LED blade display projecting visuals in mid-air through persistence of vision.",
    },
    details: {
      fr: "Projet des Olympiades de Sciences de l’Ingénieur. Une hélice de LED tourne à 1 200 tr/min, synchronisée au tour près par un capteur à effet Hall. Une Raspberry Pi découpe les visuels en tranches radiales et pilote les LED à la microseconde. Châssis modélisé en CAO et imprimé en 3D.",
      en: "Engineering Sciences Olympiads project. An LED blade spins at 1,200 RPM, synchronized per revolution by a Hall effect sensor. A Raspberry Pi slices graphics into radial segments and pulses the LEDs with microsecond precision. Frame modeled in CAD and 3D printed.",
    },
  },
  {
    num: "06",
    slug: "lvm-manager-pro",
    name: "LVM Manager Pro",
    badge: { fr: "SysAdmin & TUI", en: "SysAdmin & TUI" },
    categories: ["system"],
    stack: ["Python", "Textual", "Bash", "LVM", "Debian"],
    desc: {
      fr: "Interface terminal moderne pour gérer LVM sur serveur Linux, installable en une ligne.",
      en: "Modern terminal interface for LVM management on Linux servers, installed in one line.",
    },
    details: {
      fr: "Gestionnaire LVM interactif pour Debian et Ubuntu. Écrit en Python avec Textual : souris prise en charge, modes clair et sombre, boîtes de dialogue. Le déploiement passe par un script auto-extractible en une seule ligne.",
      en: "Interactive LVM manager for Debian and Ubuntu. Written in Python with Textual: mouse support, light and dark modes, modal dialogs. Deployment uses a single-line self-extracting script.",
    },
    image: "/projects/lvm.png",
    github: "https://github.com/nexos20lv/lvm-manager-tui",
  },
  {
    num: "07",
    slug: "portail-orientation",
    name: { fr: "Portail d’Orientation", en: "Orientation Portal" },
    badge: { fr: "SaaS & PWA", en: "SaaS & PWA" },
    categories: ["web"],
    stack: ["Next.js", "React", "Prisma", "SQLite", "PWA"],
    desc: {
      fr: "Plateforme de gestion de la semaine de l’orientation d’un lycée : IA, billets QR code et émargement mobile.",
      en: "High school orientation week platform: AI assistant, QR code tickets and mobile attendance.",
    },
    details: {
      fr: "Plateforme sur mesure pour le Lycée Paul Duez. Inscriptions aux conférences, assistant IA connecté aux fiches métiers de l’Onisep, billets QR code et appel des élèves depuis un téléphone via la PWA. Un tableau de bord administrateur gère l’événement, les alertes et les exports Excel.",
      en: "Custom platform for Lycée Paul Duez. Conference sign-ups, an AI assistant connected to official career sheets, QR code tickets and attendance from a phone via the PWA. An admin dashboard manages the event, alerts and Excel exports.",
    },
    url: "https://orientation.projetspdz.in",
  },
  {
    num: "08",
    slug: "webmap",
    name: "WebMap",
    badge: { fr: "Plugin Azuriom", en: "Azuriom plugin" },
    categories: ["web"],
    stars: 1,
    stack: ["PHP", "Azuriom", "Dynmap", "BlueMap", "Pl3xMap"],
    desc: {
      fr: "Plugin Azuriom pour intégrer les cartes Minecraft (Dynmap, BlueMap, Pl3xMap) dans un site.",
      en: "Azuriom plugin to embed Minecraft maps (Dynmap, BlueMap, Pl3xMap) into a website.",
    },
    details: {
      fr: "Plugin pour le CMS Azuriom. Il ajoute dynamiquement les cartes de serveur Minecraft au site : Dynmap, BlueMap et Pl3xMap, avec une configuration par serveur.",
      en: "Plugin for the Azuriom CMS. It dynamically adds Minecraft server maps to the site: Dynmap, BlueMap and Pl3xMap, with per-server configuration.",
    },
    github: "https://github.com/nexos20lv/WebMap",
  },
  {
    num: "09",
    slug: "la-guerre-des-capsules",
    name: "La Guerre des Capsules",
    badge: { fr: "Jeu indépendant", en: "Indie game" },
    categories: ["hardware", "desktop"],
    stars: 1,
    stack: ["Godot", "GDScript", "Electron", "Auto-update"],
    desc: {
      fr: "Jeu indie Godot avec lanceur Electron, mises à jour automatiques et serveur d’assets dédié.",
      en: "Godot indie game with an Electron launcher, automatic updates and a dedicated asset server.",
    },
    details: {
      fr: "Combat en arène, physique 2D et gameplay nerveux. L’écosystème comprend un lanceur Electron avec auto-updater et gestionnaire de versions, ainsi qu’un serveur de distribution pour les assets et mises à jour de contenu.",
      en: "Arena combat, 2D physics and fast gameplay. The ecosystem includes an Electron launcher with auto-updater and version manager, plus a distribution server for assets and content updates.",
    },
    github: "https://github.com/nexos20lv/La-Guerre-Des-Capsules",
  },
  {
    num: "10",
    slug: "apexhunt",
    name: "ApexHunt",
    badge: { fr: "Jeu IRL & PWA", en: "IRL game & PWA" },
    categories: ["web"],
    stack: ["TypeScript", "Géolocalisation", "PWA", "Temps réel"],
    desc: {
      fr: "Jeu de manhunt en conditions réelles : géolocalisation temps réel, radar sonar et mode contagion.",
      en: "Real-world manhunt game: real-time geolocation, sonar radar and infection mode.",
    },
    details: {
      fr: "PWA de manhunt pour smartphones. Les joueurs se traquent sur une carte en temps réel, avec un radar sonar, un mode contagion et une interface pensée pour le plein air.",
      en: "Smartphone PWA for manhunt. Players track each other on a live map, with a sonar radar, an infection mode and an interface made for outdoor play.",
    },
    github: "https://github.com/nexos20lv/apexhunt",
  },
  {
    num: "11",
    slug: "azurelab-dashboard",
    name: "AzureLab Dashboard",
    badge: { fr: "Cloud & supervision", en: "Cloud & monitoring" },
    categories: ["web", "system"],
    stars: 1,
    stack: ["PHP", "Azure", "Dashboard", "Monitoring"],
    desc: {
      fr: "Tableau de bord PHP pour administrer et surveiller les ressources Cloud Azure Lab.",
      en: "PHP dashboard to manage and monitor Cloud Azure Lab resources.",
    },
    details: {
      fr: "Interface web écrite en PHP pour piloter un lab Azure : suivi des ressources, état des machines et actions d’administration au même endroit. L’objectif est de garder une vue claire sur un environnement cloud sans passer par plusieurs portails.",
      en: "Web interface written in PHP to drive an Azure lab: resource tracking, machine status and admin actions in one place. The goal is a clear view of a cloud environment without jumping between portals.",
    },
    github: "https://github.com/nexos20lv/AzureLab-Dashboard",
  },
  {
    num: "12",
    slug: "nxslab-bkp",
    name: "NXSlab Backup",
    badge: { fr: "Automatisation", en: "Automation" },
    categories: ["system"],
    stack: ["Python", "Cron", "Debian", "Notifications"],
    desc: {
      fr: "Sauvegarde automatisée de serveurs et d’environnements du lab, avec notifications.",
      en: "Automated backup of lab servers and environments, with notifications.",
    },
    details: {
      fr: "Outil Python planifié par cron pour sauvegarder les serveurs et environnements du homelab NXSlab. Il envoie une notification après chaque exécution et conserve un historique des sauvegardes.",
      en: "Python tool scheduled with cron to back up NXSlab homelab servers and environments. It sends a notification after each run and keeps a backup history.",
    },
    github: "https://github.com/nexos20lv/NXSlab-Bkp",
  },
  {
    num: "13",
    slug: "lgdc-launcher",
    name: { fr: "LGDC Launcher", en: "LGDC Launcher" },
    badge: { fr: "Lanceur & auto-update", en: "Launcher & auto-update" },
    categories: ["desktop"],
    stars: 1,
    stack: ["JavaScript", "Electron", "Auto-updater", "Assets"],
    desc: {
      fr: "Lanceur officiel de La Guerre des Capsules : installation, mises à jour automatiques et démarrage en un clic.",
      en: "Official La Guerre des Capsules launcher: install, automatic updates and one-click start.",
    },
    details: {
      fr: "Application de bureau Electron qui gère l’installation et la mise à jour automatique du jeu. Elle interroge le serveur de téléchargement pour comparer les versions, télécharge les nouveaux binaires puis lance le jeu en un clic.",
      en: "Electron desktop app that handles game installation and automatic updates. It asks the download server for the latest version, downloads new binaries and then starts the game in one click.",
    },
    github: "https://github.com/nexos20lv/La-Guerre-Des-Capsules-Launcher",
  },
  {
    num: "14",
    slug: "lgdc-dl",
    name: { fr: "LGDC Download Server", en: "LGDC Download Server" },
    badge: { fr: "CDN & manifests", en: "CDN & manifests" },
    categories: ["system"],
    stars: 1,
    stack: ["JSON Manifest", "CDN", "Assets", "Distribution"],
    desc: {
      fr: "Serveur de distribution des assets, manifests de version et exécutables du jeu La Guerre des Capsules.",
      en: "Distribution server for assets, version manifests and binaries of La Guerre des Capsules.",
    },
    details: {
      fr: "Dépôt d’hébergement et point de distribution pour le lanceur : un manifest JSON décrit la dernière version du jeu et la liste des fichiers à télécharger. Il centralise les assets, les correctifs et les binaires.",
      en: "Hosting repository and distribution point for the launcher: a JSON manifest describes the latest game version and the file list to download. It stores assets, patches and binaries.",
    },
    github: "https://github.com/nexos20lv/La-Guerre-Des-Capsules-DL",
  },
  {
    num: "15",
    slug: "openinbox",
    name: "OpenInbox",
    badge: { fr: "Email & Cloud", en: "Email & cloud" },
    categories: ["web", "system"],
    stack: ["TypeScript", "Cloudflare Workers", "Email", "Serverless"],
    desc: {
      fr: "Messagerie professionnelle illimitée sur vos propres domaines, hébergée dans votre compte Cloudflare.",
      en: "Unlimited business email on your own domains, hosted entirely in your own free Cloudflare account.",
    },
    details: {
      fr: "OpenInbox (bêta) permet de gérer un nombre illimité d’utilisateurs, de boîtes, d’alias et de domaines. Tout tourne sur Cloudflare Workers, sans serveur à administrer ni tarif par utilisateur. Le déploiement se fait en un clic depuis Cloudflare.",
      en: "OpenInbox (beta) handles unlimited users, mailboxes, aliases and domains. Everything runs on Cloudflare Workers, with no server to manage and no per-seat pricing. Deployment is one click from Cloudflare.",
    },
    github: "https://github.com/nexos20lv/openinbox",
  },
];

export const APPROACH = [
  {
    id: "design",
    title: { fr: "Concevoir simple", en: "Design simple" },
    text: {
      fr: "Une interface lisible, des parcours courts, zéro fonction inutile. Je commence par le besoin réel, puis je dessine l’écran le plus direct possible.",
      en: "A readable interface, short flows, no useless features. I start from the real need, then draw the most direct screen possible.",
    },
    tags: ["React", "Next.js", "Archivo", "Design system"],
  },
  {
    id: "build",
    title: { fr: "Construire solide", en: "Build solid" },
    text: {
      fr: "Code typé, API claires, base de données propre. Chaque projet est testé sur les cas limites : réseaux lents, données longues, mobile.",
      en: "Typed code, clear APIs, a clean database. Each project is checked on edge cases: slow networks, long data, mobile.",
    },
    tags: ["TypeScript", "Node.js", "SQLite", "WebRTC"],
  },
  {
    id: "host",
    title: { fr: "Héberger soi-même", en: "Self-host it" },
    text: {
      fr: "Docker, VPS, Pterodactyl, sauvegardes automatiques. Je livre des applications que vous pouvez installer et garder chez vous, sans dépendance opaque.",
      en: "Docker, VPS, Pterodactyl, automated backups. I ship apps you can install and keep at home, with no opaque dependency.",
    },
    tags: ["Docker", "Pterodactyl", "Linux", "Cloudflare"],
  },
];

export const SKILL_GROUPS = [
  {
    id: "lang",
    label: { fr: "Langages", en: "Languages" },
    items: ["JavaScript", "TypeScript", "Python", "PHP", "Java", "C#", "SQL", "Bash", "GDScript"],
  },
  {
    id: "front",
    label: { fr: "Front-end", en: "Front-end" },
    items: ["React", "Next.js", "Vue.js", "Tailwind CSS", "HTML5", "CSS3", "Sass"],
  },
  {
    id: "back",
    label: { fr: "Back-end & données", en: "Back-end & data" },
    items: ["Node.js", "Express", "FastAPI", "Laravel", "Prisma", "SQLite", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "apps",
    label: { fr: "Bureau & mobile", en: "Desktop & mobile" },
    items: ["Electron", "Flutter", "React Native", "WebRTC", "PM2"],
  },
  {
    id: "infra",
    label: { fr: "Systèmes & cloud", en: "Systems & cloud" },
    items: ["Linux", "Debian", "Docker", "Pterodactyl", "VPS", "Nginx", "Cloudflare", "GitHub Actions", "Azure", "Google Cloud", "Git"],
  },
  {
    id: "hw",
    label: { fr: "Matériel & 3D", en: "Hardware & 3D" },
    items: ["Raspberry Pi", "Arduino", "Home Assistant", "Godot", "CAO / Impression 3D"],
  },
];

export const HARDWARE = [
  {
    id: "workstation",
    label: { fr: "Station de travail", en: "Workstation" },
    title: { fr: "PC principal", en: "Main PC" },
    lines: {
      fr: ["Développement web, bureau et jeux", "Télémétrie CPU, RAM et batterie remontée dans Home Assistant"],
      en: ["Web, desktop and game development", "CPU, RAM and battery telemetry reported to Home Assistant"],
    },
    tags: ["Windows", "VS Code", "Electron"],
  },
  {
    id: "homelab",
    label: { fr: "Serveur & lab", en: "Server & lab" },
    title: { fr: "NXSlab", en: "NXSlab" },
    lines: {
      fr: ["VPS Oracle Cloud Free Tier avec Docker", "Serveurs de bots et de jeux gérés avec Pterodactyl"],
      en: ["Oracle Cloud Free Tier VPS running Docker", "Bot and game servers managed with Pterodactyl"],
    },
    tags: ["Oracle Cloud", "Docker", "Pterodactyl", "Debian"],
  },
  {
    id: "network",
    label: { fr: "Réseau & sauvegardes", en: "Network & backups" },
    title: { fr: "Infrastructure", en: "Infrastructure" },
    lines: {
      fr: ["Reverse proxy, DNS et cache Cloudflare", "Sauvegardes automatisées planifiées par cron"],
      en: ["Reverse proxy, DNS and Cloudflare cache", "Automated backups scheduled with cron"],
    },
    tags: ["Cloudflare", "Cron", "Python"],
  },
];

export const EXPERIENCE = [
  {
    role: { fr: "Étudiant en TSTI2D", en: "TSTI2D student" },
    org: { fr: "Lycée · Filière technologique", en: "High school · Technology track" },
    period: { fr: "En cours", en: "Current" },
    location: { fr: "France", en: "France" },
    summary: {
      fr: "Je suis actuellement en classe de terminale STI2D. Cette filière m’a donné les bases de l’ingénierie : mécanique, électronique, programmation et gestion de projet.",
      en: "I am currently in my final year of the French STI2D track. It gave me the basics of engineering: mechanics, electronics, programming and project work.",
    },
    bullets: [
      {
        fr: "Projets techniques en équipe, du cahier des charges à la réalisation.",
        en: "Team technical projects, from specs to delivery.",
      },
      {
        fr: "Électronique et programmation embarquée : Raspberry Pi, capteurs, impression 3D.",
        en: "Electronics and embedded programming: Raspberry Pi, sensors, 3D printing.",
      },
      {
        fr: "Développement web et outils logiciels en parallèle des cours.",
        en: "Web development and software tools alongside classes.",
      },
    ],
    stack: ["STI2D", "Électronique", "Python", "CAO", "Projet"],
  },
  {
    role: { fr: "Développeur full-stack & logiciel", en: "Full-stack & software developer" },
    org: { fr: "Freelance / Open Source", en: "Freelance / Open Source" },
    period: { fr: "Présent", en: "Present" },
    location: { fr: "France · À distance", en: "France · Remote" },
    summary: {
      fr: "Conception d’applications web, d’outils systèmes et d’applications de bureau. Travail orienté open source, temps réel et multiplateforme.",
      en: "Building web applications, system tools and desktop apps. Work focused on open source, real time and cross-platform.",
    },
    bullets: [
      {
        fr: "Outils P2P et transferts de données sécurisés avec WebRTC.",
        en: "P2P tools and secure data transfers with WebRTC.",
      },
      {
        fr: "Dashboards et panneaux d’administration en React, Next.js et Node.js.",
        en: "Dashboards and admin panels with React, Next.js and Node.js.",
      },
      {
        fr: "Applications de bureau Electron avec mises à jour automatiques.",
        en: "Electron desktop apps with automatic updates.",
      },
      {
        fr: "Scripts systèmes, intégrations API et automatisation en Python et Bash.",
        en: "System scripts, API integrations and automation in Python and Bash.",
      },
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "Python", "Docker"],
  },
  {
    role: { fr: "Auto-hébergement & homelab", en: "Self-hosting & homelab" },
    org: { fr: "NXSlab · Oracle Cloud", en: "NXSlab · Oracle Cloud" },
    period: { fr: "En continu", en: "Ongoing" },
    location: { fr: "VPS · À distance", en: "VPS · Remote" },
    summary: {
      fr: "Exploitation d’un lab personnel sur un VPS Oracle Cloud Free Tier : conteneurs Docker, serveurs de bots et services en ligne.",
      en: "Running a personal lab on an Oracle Cloud Free Tier VPS: Docker containers, bot servers and online services.",
    },
    bullets: [
      {
        fr: "VPS Oracle Cloud Free Tier sous Debian, avec Docker pour les services.",
        en: "Oracle Cloud Free Tier VPS on Debian, with Docker for the services.",
      },
      {
        fr: "Pterodactyl pour héberger et gérer les serveurs de bots et de jeux.",
        en: "Pterodactyl to host and manage bot and game servers.",
      },
      {
        fr: "Sauvegardes automatisées, reverse proxy Nginx, DNS et cache Cloudflare.",
        en: "Automated backups, Nginx reverse proxy, DNS and Cloudflare cache.",
      },
    ],
    stack: ["Oracle Cloud", "Docker", "Pterodactyl", "Debian", "Cloudflare"],
  },
];

export const STATS = [
  { value: "18", label: { fr: "Dépôts publics", en: "Public repos" } },
  { value: "50+", label: { fr: "Étoiles GitHub", en: "GitHub stars" } },
  { value: "15", label: { fr: "Projets présentés", en: "Featured projects" } },
  { value: "2024", label: { fr: "Sur GitHub depuis", en: "On GitHub since" } },
];
