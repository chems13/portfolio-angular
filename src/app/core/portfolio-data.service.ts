import { Injectable } from '@angular/core';
import { Offer, Project, Step } from './models';

/**
 * Toutes les données du portfolio au même endroit.
 * Pour changer un prix, un texte ou ajouter un projet : c'est ici, pas dans le HTML.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  // À REMPLACER par tes vraies coordonnées
  readonly contact = {
    name: 'Chems',
    email: 'TON-EMAIL@exemple.fr',
    phone: '06 00 00 00 00',
  };

  readonly offers: Offer[] = [
    {
      icon: '🏪',
      title: 'Site vitrine',
      description:
        "Pour restaurants, artisans, salons, boutiques : présentation, horaires, carte ou tarifs, plan d'accès, bouton d'appel et formulaire de contact.",
      price: 'à partir de 390 €',
    },
    {
      icon: '🛠️',
      title: 'Correction & dépannage',
      description:
        "Site cassé, page lente, bug d'affichage sur mobile, problème WordPress : je diagnostique et je corrige rapidement.",
      price: 'à partir de 60 €',
    },
    {
      icon: '⚡',
      title: 'Application web Angular',
      description:
        'Outils internes, tableaux de bord, espaces clients, formulaires avancés : développement sur mesure en Angular et TypeScript, connecté à votre API (REST, Spring Boot).',
      price: 'sur devis',
    },
    {
      icon: '🔧',
      title: 'Maintenance mensuelle',
      description:
        "Mises à jour, modifications de contenu, sauvegardes et petites évolutions. Vous m'écrivez, c'est fait.",
      price: 'à partir de 29 € / mois',
    },
  ];

  readonly projects: Project[] = [
    {
      title: 'Site de restaurant',
      label: 'Projet démo · Restaurant',
      description: "Carte, horaires, réservation par téléphone en un clic, plan d'accès.",
      thumbText: 'Le Petit Comptoir',
      gradient: 'linear-gradient(135deg,#7a2e1d,#d9822b)',
      link: '/demos/restaurant',
      linkText: 'Voir le site →',
    },
    {
      title: "Site d'artisan",
      label: 'Projet démo · Artisan',
      description: "Services, zone d'intervention, urgence 7j/7, demande de devis.",
      thumbText: 'Martin Plomberie',
      gradient: 'linear-gradient(135deg,#123a5c,#2d7fc1)',
      link: '/demos/artisan',
      linkText: 'Voir le site →',
    },
    {
      title: 'Ce portfolio',
      label: 'Angular · Open source',
      description:
        'Composants standalone, signals, routing avec lazy loading, formulaire réactif avec validation.',
      thumbText: 'Angular',
      gradient: 'linear-gradient(135deg,#1d2f6f,#4f8cff)',
      link: null,
      externalUrl: 'https://github.com/chems13/portfolio-angular',
      linkText: 'Voir le code sur GitHub →',
    },
  ];

  readonly steps: Step[] = [
    { title: 'On échange', description: '15 minutes au téléphone pour comprendre votre activité et vos besoins.' },
    { title: 'Devis fixe', description: 'Vous recevez un prix clair et un délai. Rien ne commence sans votre accord.' },
    { title: 'Je construis', description: 'Vous voyez une première version en ligne et demandez les ajustements.' },
    { title: 'Mise en ligne', description: 'Votre site est publié sur votre nom de domaine, prêt à recevoir des clients.' },
  ];

  readonly stack: string[] = [
    'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Responsive design',
    'Java', 'Spring Boot', 'API REST', 'WordPress', 'Git', 'SEO de base',
  ];
}
