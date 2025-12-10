import { Component } from '@angular/core';
import { ProductsService } from '../services/products.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
  <h1>À propos</h1>
  <p>Au Petit Village confectionne des figurines inspirées de la BD <em>Astérix et Obélix</em>, peintes à la main.</p>
  <p>Nous nous adressons aux passionnés entre 30 et 55 ans, nostalgiques des aventures gauloises.</p>
  <p><strong>Catalogue actuel :</strong> {{count}} figurines.</p>
  `
})
export class AboutComponent {
  count = 0;
  constructor(products: ProductsService){
    this.count = products.getAll().length;
  }
}
