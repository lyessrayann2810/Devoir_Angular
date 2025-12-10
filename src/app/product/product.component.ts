import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductsService, Product } from '../services/products.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <a routerLink="/">← Retour au catalogue</a>
  <ng-container *ngIf="product; else notfound">
    <div class="grid" style="grid-template-columns: 1fr 1.2fr; align-items:start;">
      <img [src]="product.image" [alt]="product.name" style="width:100%; background:#fff; border-radius:12px; padding:1rem; object-fit:contain">
      <div>
        <h1>{{ product.name }}</h1>
        <p class="price">{{ product.price | currency:'EUR' }}</p>
        <p>{{ product.description }}</p>
      </div>
    </div>
  </ng-container>
  <ng-template #notfound>
    <h2>Produit introuvable</h2>
  </ng-template>
  `
})
export class ProductComponent {
  product?: Product;
  constructor(route: ActivatedRoute, products: ProductsService){
    const id = Number(route.snapshot.paramMap.get('id'));
    this.product = products.getById(id);
  }
}
