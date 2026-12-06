import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Dish {
  name: string;
  detail?: string;
  price: number;
}

interface MenuSection {
  title: string;
  dishes: Dish[];
}

@Component({
  selector: 'app-demo-restaurant',
  imports: [RouterLink],
  templateUrl: './demo-restaurant.html',
  styleUrl: './demo-restaurant.css',
})
export class DemoRestaurant {
  protected readonly phone = '01 00 00 00 00';

  /** La carte en deux colonnes : modifier ici pour changer les plats. */
  protected readonly columns: MenuSection[][] = [
    [
      {
        title: 'Entrées',
        dishes: [
          { name: 'Velouté de saison', detail: 'crème légère, croûtons', price: 7 },
          { name: 'Œuf parfait', detail: 'champignons, noisettes', price: 9 },
          { name: 'Terrine maison', detail: 'pickles, pain grillé', price: 8 },
        ],
      },
      {
        title: 'Desserts',
        dishes: [
          { name: 'Mousse au chocolat', price: 6 },
          { name: 'Tarte fine aux pommes', detail: 'glace vanille', price: 7 },
        ],
      },
    ],
    [
      {
        title: 'Plats',
        dishes: [
          { name: 'Bœuf bourguignon', detail: 'purée maison', price: 18 },
          { name: 'Poisson du marché', detail: 'légumes rôtis, beurre blanc', price: 19 },
          { name: 'Risotto crémeux', detail: 'courge et parmesan', price: 16 },
          { name: 'Burger du Comptoir', detail: 'frites fraîches', price: 15 },
        ],
      },
      {
        title: 'Formule midi',
        dishes: [{ name: 'Entrée + plat ou plat + dessert', price: 16 }],
      },
    ],
  ];
}
