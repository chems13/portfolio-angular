import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Chems — Création de sites web & développement',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    // Les démos sont chargées seulement quand on les ouvre (lazy loading)
    path: 'demos/restaurant',
    title: 'Le Petit Comptoir — site démo',
    loadComponent: () => import('./pages/demo-restaurant/demo-restaurant').then((m) => m.DemoRestaurant),
  },
  {
    path: 'demos/artisan',
    title: 'Martin Plomberie — site démo',
    loadComponent: () => import('./pages/demo-artisan/demo-artisan').then((m) => m.DemoArtisan),
  },
  { path: '**', redirectTo: '' },
];
