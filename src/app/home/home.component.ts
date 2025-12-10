import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService, Product } from '../services/products.service';
import { SortByPricePipe } from '../pipes/sort-by-price.pipe';
import { FilterByNamePipe } from '../pipes/filter-by-name.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, SortByPricePipe, FilterByNamePipe, FormsModule],
  template: `
    <h1>Catalogue des figurines</h1>

    <div>
      <input
        type="search"
        placeholder="Rechercher par nom..."
        [(ngModel)]="query"
        (ngModelChange)="onQueryChange($event)"
      />

      <select [(ngModel)]="direction">
        <option value="asc">Prix croissant</option>
        <option value="desc">Prix décroissant</option>
      </select>
    </div>

    <ul>
      <li *ngFor="let p of (products | filterByName: query | sortByPrice: direction)">
        <img [src]="p.image" [alt]="p.name" style="width:120px; height:80px; object-fit:contain;">
        <h3>{{ p.name }}</h3>
        <p>Prix : {{ p.price | currency:'EUR' }}</p>
        <a [routerLink]="['/product', p.id]">Voir le produit</a>
      </li>
    </ul>
  `
})
export class HomeComponent {
  products: Product[] = [];
  query = '';
  direction: 'asc' | 'desc' = 'asc';

  constructor(private productsService: ProductsService) {
    this.products = this.productsService.getAll();
  }

  onQueryChange(value: string) {
    // juste pour montrer la gestion de l'événement
    this.query = value;
  }
}


