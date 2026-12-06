import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `<footer><div class="wrap">© {{ year }} Chems — Développeur web freelance</div></footer>`,
  styles: `
    footer { padding: 30px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: .85rem; text-align: center; }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
}
