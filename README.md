# Portfolio — Pierre Bouteman (NeXoS_20)

Portfolio personnel de **Pierre Bouteman** (`NeXoS_20`), développeur full-stack : applications web, bureau, outils Linux et matériel embarqué.

🌐 **En ligne : [btmpierre.me](https://btmpierre.me/)**  
💻 **GitHub : [github.com/nexos20lv](https://github.com/nexos20lv)**  
💬 **Contact : [Discord — NeXoS_20](https://discord.com/users/1545915805374357536)**

![Aperçu Open Graph du portfolio](public/og.png)

---

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Architecture](#architecture)
- [Démarrage](#démarrage)
- [Déploiement](#déploiement)
- [Personnaliser le site](#personnaliser-le-site)
- [Direction artistique](#direction-artistique)
- [Accessibilité et performance](#accessibilité-et-performance)
- [Licence](#licence)

---

## Fonctionnalités

- **Bilingue FR / EN** : langue du navigateur détectée au premier passage, bascule instantanée, langue mémorisée (`localStorage` et paramètre `?lang=fr|en`).
- **Navigation clavier** : flèches `↑` `↓` pour passer d'une section à l'autre.
- **15 projets** : carte, technologies, étoiles GitHub, liens dépôt / site et fiche détail en modale.
- **Filtres** : par catégorie (Web, Bureau, Système, Hardware) et par technologie au clic sur un chip.
- **Sections** : Hero, Approche, Projets, Compétences, Matériel, Expérience, Contact.
- **Visuels** : vraies captures pour NOYAU et LVM Manager Pro, tuiles typographiques quadrillées pour les autres projets.
- **Animations sobres** : entrée du hero, apparition au scroll, barre de progression de lecture, survols, modale.
- **SEO** : `robots.txt`, `sitemap.xml`, `canonical`, Open Graph / Twitter, données structurées JSON-LD `Person` avec les projets.
- **Accessibilité** : navigation clavier, focus visible, modale avec piège de focus et fermeture sur `Échap`, `prefers-reduced-motion`.

---

## Stack technique

| Outil | Rôle |
| --- | --- |
| [React 19](https://react.dev/) | Interface |
| [Vite 6](https://vite.dev/) | Serveur de dev et build |
| [lucide-react](https://lucide.dev/) | Icônes |
| [Archivo Variable](https://fontsource.org/fonts/archivo) | Titres et texte |
| [JetBrains Mono Variable](https://fontsource.org/fonts/jetbrains-mono) | Labels, données, boutons, code |

Aucun framework CSS, aucune image générée : le style est écrit à la main dans `src/styles.css`.

---

## Architecture

```text
.
├── .github/workflows/deploy-pages.yml   # build + déploiement GitHub Pages
├── worker/
│   ├── index.js                         # relais formulaire → Discord (secret côté serveur)
│   └── wrangler.toml
├── public/
│   ├── CNAME                            # domaine personnalisé (btmpierre.me)
│   ├── favicon.svg
│   ├── og.png                           # image Open Graph 1200 × 630
│   ├── robots.txt
│   ├── sitemap.xml
│   └── projects/                        # captures réelles des projets
├── src/
│   ├── main.jsx                         # point d'entrée, polices, styles
│   ├── App.jsx                          # assemble les sections
│   ├── styles.css                       # tokens, composants, responsive, mouvement
│   ├── data.js                          # contenu : projets, approche, compétences, matériel, expérience
│   ├── i18n.js                          # textes FR / EN
│   ├── lib/
│   │   ├── hooks.js                     # useLang, useReveal, useScrollProgress
│   │   └── utils.js                     # loc(), pad2()
│   ├── components/
│   │   ├── Topbar.jsx  Brand.jsx  LangSwitch.jsx
│   │   ├── ProjectCard.jsx  ProjectCover.jsx  ProjectModal.jsx
│   │   ├── ContactForm.jsx  Footer.jsx
│   └── sections/
│       ├── Hero.jsx  Approach.jsx  Projects.jsx  Skills.jsx
│       ├── Hardware.jsx  Experience.jsx  Contact.jsx
├── index.html                           # métadonnées SEO, Open Graph, JSON-LD
├── vite.config.js
└── package.json
```

---

## Démarrage

Prérequis : **Node.js 22** ou plus récent.

```bash
# Installer les dépendances
npm install

# Serveur de développement (http://127.0.0.1:5173)
npm run dev

# Build de production dans dist/
npm run build

# Prévisualiser le build
npm run preview
```

---

## Déploiement

Le site est publié automatiquement sur **GitHub Pages** à chaque push sur `main` via `.github/workflows/deploy-pages.yml` :

1. installation des dépendances (`npm ci`) ;
2. build Vite (`npm run build`) ;
3. envoi de `dist/` comme artefact Pages ;
4. déploiement sur l'environnement `github-pages`.

Le domaine `btmpierre.me` est porté par `public/CNAME`, copié dans `dist/` au build.

Pour déployer sur un autre hébergeur (Vercel, Netlify, Cloudflare Pages), il suffit de publier le dossier `dist/` après `npm run build`.

---

## Personnaliser le site

### Ajouter ou modifier un projet

Tout est dans `src/data.js`, tableau `PROJECTS` :

```js
{
  num: "16",                       // numéro affiché (P—16)
  slug: "mon-projet",              // utilisé dans la tuile typographique
  name: "Mon projet",              // ou { fr: "...", en: "..." }
  badge: { fr: "Web", en: "Web" },
  categories: ["web"],             // web | desktop | system | hardware
  stars: 10,                       // optionnel
  stack: ["React", "Node.js"],
  desc: { fr: "Une phrase.", en: "One sentence." },
  details: { fr: "Paragraphe.", en: "Paragraph." },
  image: "/projects/mon-projet.png", // optionnel : capture dans public/projects/
  url: "https://exemple.fr",       // optionnel
  github: "https://github.com/nexos20lv/mon-projet",
}
```

Sans `image`, le projet reçoit une tuile typographique (grille, index, slug violet, technologies).

### Modifier les textes

Les textes d'interface sont dans `src/i18n.js`. Chaque clé existe en `fr` et en `en`. Pense à mettre à jour les deux langues.

### Modifier le matériel, l'approche ou l'expérience

- `HARDWARE` : cartes de la section « Mon matériel ».
- `APPROACH` : cartes de la section « Approche ».
- `SKILL_GROUPS` : groupes de compétences.
- `EXPERIENCE` : cartes d'expérience.
- `STATS` : chiffres du panneau du hero.

### Formulaire de contact → Discord (via Cloudflare Worker)

Le formulaire (nom, email, message) n'envoie rien directement à Discord : il poste en JSON vers un petit **Cloudflare Worker** (`worker/index.js`) qui garde le webhook Discord dans un secret côté serveur. Aucun secret n'est présent dans le dépôt ni dans le bundle JavaScript.

**Sécurité du Worker**
- Secret `DISCORD_WEBHOOK_URL` stocké avec `wrangler secret put` (jamais commité).
- Origine autorisée : `https://btmpierre.me` (et `http://127.0.0.1:5173` en dev), configurable via `ALLOWED_ORIGINS`.
- Validation stricte des champs (longueur nom, format email, taille du message).
- Limite de taille du corps (8 Ko), honeypot, limite de 5 messages par 10 minutes et par IP.
- `allowed_mentions: { parse: [] }` : le message ne peut pas pinger le serveur Discord.
- Le contenu du message n'est jamais journalisé.

**Déploiement du Worker**

```bash
# 1. Connexion Cloudflare (ouvre le navigateur)
npx wrangler login

# 2. Enregistrer le webhook Discord (Discord > Paramètres du salon > Intégrations > Webhooks)
npx wrangler secret put DISCORD_WEBHOOK_URL -c worker/wrangler.toml

# 3. Déployer
npx wrangler deploy -c worker/wrangler.toml
```

Wrangler affiche l'URL publique du Worker. Pour ce projet, elle est déjà déployée : `https://portfolio-contact.nexos-dons.workers.dev`.

**Côté site**

Renseigne cette URL comme variable GitHub Actions :

```bash
gh variable set VITE_CONTACT_ENDPOINT --repo nexos20lv/nexos20lv.github.io --body "https://portfolio-contact.nexos-dons.workers.dev"
```

Puis relance le déploiement (`git commit --allow-empty -m "redeploy" && git push`). En local, crée un fichier `.env` avec `VITE_CONTACT_ENDPOINT=...`.

Si la variable est vide, le formulaire reste affiché mais répond « formulaire non activé, passez par Discord ».

Le formulaire inclut une validation côté client (nom, email valide, message de 10 caractères minimum), un champ anti-spam caché et des états envoi / succès / erreur.

### Langue

La langue est choisie dans cet ordre : paramètre d'URL `?lang=fr` ou `?lang=en`, langue sauvegardée, puis langue du navigateur (`navigator.languages`). Le choix est mémorisé. Les liens `?lang=fr` et `?lang=en` sont déclarés dans le sitemap et les balises `hreflang` de `index.html`.

### Statistiques de visite (Cloudflare Web Analytics)

Sans cookies et sans bannière. Dans le tableau de bord Cloudflare : Web Analytics → Ajouter un site → `btmpierre.me`, puis copier le token.

```bash
gh variable set VITE_CF_ANALYTICS_TOKEN --repo nexos20lv/nexos20lv.github.io --body "<token>"
```

Le script n'est chargé que si la variable est définie. Relance le déploiement ensuite.

### SEO et partage

- `index.html` : titre, description, `canonical`, Open Graph, Twitter, JSON-LD `Person`. Remplace `https://btmpierre.me` si le domaine change.
- `public/robots.txt` et `public/sitemap.xml` : même domaine à mettre à jour.
- `public/og.png` : image 1200 × 630 pour les partages.

---

## Direction artistique

Brutalisme tactile + grille suisse, thème sombre unique, sans dégradé ni flou.

| Token | Valeur | Usage |
| --- | --- | --- |
| `--bg` | `#0e0e10` | Fond général |
| `--panel` | `#141417` | Panneaux et cartes |
| `--panel-raised` | `#19191d` | Surface surélevée / active |
| `--line` | `#27272c` | Bordures standard |
| `--line-strong` | `#3b3b44` | Bordures interactives |
| `--text` | `#f4f4f5` | Texte principal |
| `--muted` | `#8a8a93` | Texte secondaire |
| `--muted-2` | `#62626b` | Métadonnées |
| `--accent` | `#8957e5` | Accent unique (actif, focus, progression) |
| `--accent-ink` | `#0e0e10` | Texte sur accent |

- Polices : **Archivo** pour les titres et le texte, **JetBrains Mono** pour les labels, boutons, données et code.
- Angles droits, bordures 1 px, ombres dures décalées.
- Accent violet réservé à l'état actif, au focus et à la progression.
- Points de rupture : 1120, 900, 760, 640 et 560 px.

Les tokens et classes sont définis dans `src/styles.css`.

---

## Accessibilité et performance

- HTML sémantique (`header`, `nav`, `main`, `section`, `footer`, `dialog`).
- Modale : `role="dialog"`, `aria-modal`, piège de focus, retour du focus à la fermeture.
- Filtres : `role="tablist"` / `role="tab"`, `aria-selected` ; chips : `aria-pressed`.
- Focus visible violet sur tous les éléments interactifs.
- `prefers-reduced-motion` désactive les animations et transitions.
- Images en `loading="lazy"`, polices variables locales, aucune librairie UI lourde.

---

## Licence

[MIT](LICENSE) © 2026 Pierre Bouteman
