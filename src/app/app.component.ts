import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <header class="site"><app-header/></header>
    <main class="container">
      <router-outlet/>
    </main>
    <footer class="site"><app-footer/></footer>
  `
})
export class AppComponent {}
