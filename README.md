# Portfolio — MAMINIRINA Cinthia Sevigne

Site personnel de l'**Ingénieure en Administration des Systèmes, Réseaux et
Sécurité** — projets, expériences et compétences.

**Stack** : HTML · CSS · JavaScript vanilla (aucun framework, aucun build)

## Voir le site localement

```bash
git clone https://github.com/Maminirina01cinthia/portfolio.git
cd portfolio

# Option 1 : ouvrir directement
#   double-cliquer sur index.html

# Option 2 : petit serveur local (recommandé)
python3 -m http.server 8000
# → http://localhost:8000
```

## Structure

```
portfolio/
├── index.html          # Page unique (hero, à propos, expériences, projets…)
├── css/style.css       # Thème sombre, composants, visionneuse
├── js/main.js          # Menu, révélations au scroll, compteurs, lightbox
└── assets/             # Captures des projets
    ├── siem/           #   Kibana Discover
    ├── ha/             #   Basculement cluster HA
    ├── forensics/      #   Récupération Sleuth Kit
    ├── monitoring/     #   Dashboard Grafana
    ├── backup/         #   Restauration restic
    └── *.png           #   CyberShield, FID, MPLS…
```

## Contenu

- **Hero** — présentation, compteurs, statut de disponibilité
- **À propos** — profil, faits marquants
- **Expériences** — timeline (APMF, ASECNA, FID) + formation
- **Projets** — projet vedette CyberShield + 8 cartes avec captures
  cliquables (visionneuse plein écran)
- **Compétences** — systèmes, réseaux, cybersécurité, supervision…
- **Contact** — formulaire + coordonnées

## Déploiement

Le site est statique — hébergeable partout :

| Hébergeur | Commande / action |
|---|---|
| **GitHub Pages** | Settings → Pages → branche `master` → Save |
| **Netlify** | Glisser-déposer le dossier sur app.netlify.com |
| **Vercel** | `vercel --prod` à la racine |
| **Serveur** | Copier le dossier dans `/var/www/html` |

### GitHub Pages (gratuit)

```bash
# Après avoir poussé le dépôt :
# Sur github.com → Settings → Pages → Source: Deploy from a branch
# Branch: master / (root) → Save
# Site : https://Maminirina01cinthia.github.io/portfolio/
```

## Personnaliser

- Couleurs : variables CSS dans `:root` (`css/style.css`)
- Textes : tout est dans `index.html`
- Ajouter un projet : copier un bloc `<article class="project-card">` et
  déposer les captures dans `assets/`

## Auteur

**MAMINIRINA Cinthia Sevigne** — Beravina, Fianarantsoa, Madagascar
- GitHub : [Maminirina01cinthia](https://github.com/Maminirina01cinthia)
- Email : maminirinacinthiasevigne@gmail.com
