import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { ContactForm } from './contact-form/contact-form';
import { PortfolioDataService } from '../../core/portfolio-data.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Header, Footer, ContactForm],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  /** inject() récupère le service de données (injection de dépendances). */
  protected readonly data = inject(PortfolioDataService);
}
