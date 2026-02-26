import { Routes } from '@angular/router';
import { Cart } from './features/cart/cart';

export const routes: Routes = [
  {
    path: 'cart',
    component: Cart,
  }, // route component standalone

  {
    path: '',
    redirectTo: 'cart',
    pathMatch: 'full',
  }, // optional default route
  { path: '**', redirectTo: 'cart' }, // optional fallback route
];
