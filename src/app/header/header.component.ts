import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div>
      <img src="assets/logo.png" alt="Logo Au Petit Village" style="height:40px;">
      <h1>Au Petit Village</h1>

      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          Accueil
        </a>
        <a routerLink="/a-propos" routerLinkActive="active">
          À propos
        </a>
      </nav>
    </div>
  `
})
export class HeaderComponent {}


