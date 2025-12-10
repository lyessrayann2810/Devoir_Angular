import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <div class="container">
    <p>© {{year}} Au Petit Village — Tous droits réservés.</p>
    <p>
      Suivez-nous :
      <a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a> ·
      <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a> ·
      <a href="https://twitter.com" target="_blank" rel="noopener">X/Twitter</a>
    </p>
  </div>
  `
})
export class FooterComponent {
  year = new Date().getFullYear();
}
