# Facebook Clone — TP

Page simulaire à Facebook (fil d'actualité), réalisée en HTML / CSS / JS vanilla.

## Structure du projet

```
facebook-clone/
├── index.html          # Page principale
├── css/
│   └── style.css       # Tous les styles
├── js/
│   └── app.js          # Interactivité (like, modal, publication)
├── vercel.json         # Config déploiement Vercel
├── .gitignore
└── README.md
```

## Fonctionnalités

- Navbar responsive avec logo Facebook, barre de recherche, icônes de navigation et profil
- Sidebar gauche : menu de navigation, raccourcis
- Sidebar droite : contacts en ligne, événements
- Fil d'actualité :
  - Bloc "Créer une publication" avec modal fonctionnel
  - Stories (barre horizontale scrollable)
  - Posts avec réactions (👍 ❤️ 😆), commentaires, partage
  - Publicités simulées (Netcup, ElevenLabs)
- Boutons J'aime interactifs (toggle bleu / gris + compteur)
- Modal de création de post avec publication dans le fil
- Responsive : mobile, tablette, desktop

## Déploiement sur Vercel

### 1. Push sur GitHub

```bash
git init
git add .
git commit -m "feat: facebook clone TP"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/facebook-clone.git
git push -u origin main
```

### 2. Déployer sur Vercel

**Option A — via le site (plus simple) :**
1. Aller sur [vercel.com](https://vercel.com) → **New Project**
2. Importer le repo GitHub `facebook-clone`
3. Laisser tous les paramètres par défaut → **Deploy**
4. Votre URL sera du type `facebook-clone-xxx.vercel.app`

**Option B — via CLI :**
```bash
npm i -g vercel
vercel login
vercel --prod
```
