# Portfolio — Chems, développeur web freelance

Portfolio personnel développé en **Angular 21**, avec deux sites de démonstration (restaurant et artisan).

## Fonctionnalités techniques

- **Composants standalone** (sans NgModule)
- **Signals** pour l'état réactif (menu mobile, état d'envoi des formulaires)
- **Nouvelle syntaxe de templates** : `@for`, `@if`
- **Routing avec lazy loading** : chaque page est chargée seulement quand on l'ouvre
- **Navigation par ancres** (`withInMemoryScrolling`)
- **Formulaires réactifs** typés, avec validation et messages d'erreur
- **Service de données** injecté avec `inject()` : tout le contenu est centralisé
- Design responsive, sans librairie CSS

## Structure

```
src/app/
├── core/
│   ├── models.ts                  # interfaces TypeScript
│   └── portfolio-data.service.ts  # contenu du site (offres, projets, contact)
├── layout/
│   ├── header/                    # navigation + menu mobile
│   └── footer/
├── pages/
│   ├── home/                      # page principale
│   │   └── contact-form/          # formulaire réactif
│   ├── demo-restaurant/
│   └── demo-artisan/
├── app.routes.ts
└── app.config.ts
```

## Lancer le projet

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build de production dans dist/
```

## Évolutions prévues

- API Spring Boot pour recevoir les messages du formulaire de contact
