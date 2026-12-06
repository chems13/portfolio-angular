import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortfolioDataService } from '../../../core/portfolio-data.service';
import { ContactRequest } from '../../../core/models';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(PortfolioDataService);

  protected readonly needs = ['Site vitrine', 'Correction / dépannage', 'Application Angular', 'Maintenance', 'Autre'];
  protected readonly sent = signal(false);

  /** Formulaire réactif : chaque champ a sa valeur et ses règles de validation. */
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    need: [this.needs[0], Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  /** Vrai si le champ est invalide ET que l'utilisateur l'a déjà touché. */
  protected showError(field: keyof ContactRequest): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // affiche toutes les erreurs d'un coup
      return;
    }

    // Pas de serveur : on ouvre la messagerie du visiteur avec le message pré-rempli.
    // (Plus tard : remplacer par un appel HTTP vers une API Spring Boot.)
    const request: ContactRequest = this.form.getRawValue();
    const subject = encodeURIComponent(`Demande de devis : ${request.need}`);
    const body = encodeURIComponent(`${request.message}\n\n${request.name}\n${request.email}`);
    window.location.href = `mailto:${this.data.contact.email}?subject=${subject}&body=${body}`;

    this.sent.set(true);
    this.form.reset();
  }
}
