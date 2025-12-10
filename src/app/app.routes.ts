import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ProductComponent } from './product/product.component';

export const appRoutes: Routes = [
  { path: '', component: HomeComponent, title: 'Accueil - Au Petit Village' },
  { path: 'product/:id', component: ProductComponent, title: 'Produit - Au Petit Village' },
  { path: 'a-propos', component: AboutComponent, title: 'À propos - Au Petit Village' },
];
