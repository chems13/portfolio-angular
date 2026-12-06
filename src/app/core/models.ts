/** Un service vendu (site vitrine, dépannage...). */
export interface Offer {
  icon: string;
  title: string;
  description: string;
  price: string;
}

/** Une réalisation affichée dans le portfolio. */
export interface Project {
  title: string;
  label: string;
  description: string;
  thumbText: string;
  gradient: string;
  /** Route Angular vers la démo, ou null si pas de démo en ligne. */
  link: string | null;
  /** Lien vers un site externe (GitHub...), ouvert dans un nouvel onglet. */
  externalUrl?: string;
  linkText: string;
}

/** Une étape de la méthode de travail. */
export interface Step {
  title: string;
  description: string;
}

/** Message envoyé depuis le formulaire de contact. */
export interface ContactRequest {
  name: string;
  email: string;
  need: string;
  message: string;
}
