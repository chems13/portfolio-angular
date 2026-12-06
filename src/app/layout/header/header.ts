import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  /** Menu mobile ouvert ou fermé (signal = valeur réactive). */
  protected readonly menuOpen = signal(false);

  protected readonly links = [
    { label: 'Services', fragment: 'services' },
    { label: 'Réalisations', fragment: 'realisations' },
    { label: 'Méthode', fragment: 'methode' },
    { label: 'Contact', fragment: 'contact' },
  ];

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
