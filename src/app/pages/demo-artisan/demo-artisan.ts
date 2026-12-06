import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-demo-artisan',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './demo-artisan.html',
  styleUrl: './demo-artisan.css',
})
export class DemoArtisan {
  private readonly fb = inject(FormBuilder);

  protected readonly phone = '06 00 00 00 00';
  protected readonly sent = signal(false);

  protected readonly services = [
    { icon: '💧', title: 'Recherche de fuite', text: 'Détection et réparation rapide, sans casse inutile.' },
    { icon: '🔥', title: 'Chauffe-eau', text: 'Remplacement, entretien et dépannage toutes marques.' },
    { icon: '🛁', title: 'Salle de bain', text: "Rénovation complète, douche à l'italienne, mise aux normes." },
    { icon: '🚿', title: 'Débouchage', text: 'Canalisations, WC, éviers : intervention le jour même.' },
  ];

  protected readonly requestTypes = ['Fuite / dépannage', 'Chauffe-eau', 'Salle de bain', 'Chauffage', 'Autre'];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9 +.]{10,}$/)]],
    type: [this.requestTypes[0]],
    details: [''],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Site démo : aucune donnée n'est envoyée.
    this.sent.set(true);
  }
}
