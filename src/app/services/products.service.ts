import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  // Ici je stocke les produits dans le service pour l'exercice.
  private products: Product[] = [
    { id: 1, name: 'Asterix – Le Penseur', description: 'Figurine peinte à la main.', price: 39.90, image: 'assets/products/asterix.png' },
    { id: 2, name: 'Obelix – Menhir Sprint', description: 'Obélix en pleine course.', price: 49.90, image: 'assets/products/obelix.png' },
    { id: 3, name: 'Idéfix – Toutou Héros', description: 'Le fidèle compagnon.', price: 19.90, image: 'assets/products/idefix.png' },
    { id: 4, name: 'Panoramix – Potion Master', description: 'Le druide et sa potion.', price: 44.90, image: 'assets/products/panoramix.png' }
  ];

  getAll(){ return this.products; }
  getById(id: number){ return this.products.find(p => p.id === id); }
}
