# BibleQuest - Site Vitrine

Bienvenue sur le dépôt du site vitrine de **BibleQuest**, l'application qui combine réseau social, étude biblique approfondie et jeux interactifs. Ce site présente les fonctionnalités de l'application, les témoignages des utilisateurs, l'équipe derrière le projet, et permet de rediriger les visiteurs vers les liens de téléchargement (App Store & Google Play).

## 🚀 Fonctionnalités du Site

- **Design Moderne & Épuré** : Thème sombre (Dark Mode natif) avec des touches de couleurs et des dégradés.
- **Multilingue (i18n natif)** : Support de plusieurs langues (Français, English, Español, Deutsch) sans dépendance lourde, grâce un composable Vue natif (`useTranslations`) avec persistance dans le `localStorage`.
- **Responsive Design** : Adapté pour les mobiles, tablettes et ordinateurs de bureau grâce à Tailwind CSS.
- **Pages Légales Incluses** : Routes configurées pour la Politique de Confidentialité et les Conditions Générales d'Utilisation.

## 🛠️ Stack Technique

- **Framework** : [Vue.js 3](https://vuejs.org/) (Composition API, `<script setup>`)
- **Outil de Build** : [Vite](https://vitejs.dev/)
- **Typage** : [TypeScript](https://www.typescriptlang.org/)
- **Routage** : [Vue Router](https://router.vuejs.org/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Icônes** : [Remix Icon](https://remixicon.com/)

## 📂 Structure du Projet

```text
src/
├── assets/          # Styles globaux (main.css) et ressources
├── components/      # Composants Vue réutilisables
│   ├── layout/      # Header et Footer
│   └── sections/    # Sections de la page d'accueil (Hero, Features, Testimonials, Team, etc.)
├── composables/     # Hooks natifs (ex. useTranslations.ts pour la gestion des langues)
├── router/          # Configuration du système de routage (Vue Router)
├── views/           # Pages de l'application (HomeView, PrivacyPolicyView, TermsOfServiceView)
├── App.vue          # Composant racine
└── main.ts          # Point d'entrée principal de l'application
```

## ⚙️ Installation et Lancement

1. **Cloner le projet** (si nécessaire) :
   ```bash
   git clone git@github.com:i20tech/biblequest.app.git
   cd biblequest
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```
   *Ou avec yarn / pnpm : `yarn install` / `pnpm install`*

3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
   Le site sera accessible localement, généralement sur `http://localhost:5173`.

4. **Compiler pour la production** :
   ```bash
   npm run build
   ```
   Les fichiers optimisés seront générés dans le dossier `dist/`.

## 🌐 Gestion des Langues (Traductions)

La gestion des langues a été simplifiée pour être le plus léger possible. Les traductions se trouvent dans le fichier :
`src/composables/useTranslations.ts`

Pour ajouter une nouvelle langue ou modifier une traduction :
1. Ouvrez `useTranslations.ts`.
2. Ajoutez ou modifiez les clés dans l'objet `messages`.
3. Le changement est automatiquement pris en compte à travers tous les composants qui utilisent le hook `const { t } = useTranslations();`.

## 🧑‍💻 Développé par
Ce projet est une collaboration entre **WeAct4Christ** et **i20 Technologies**.
