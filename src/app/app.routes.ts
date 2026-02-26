import { Routes } from '@angular/router';
import { Cart } from './features/cart/cart';

export const routes: Routes = [
  {
    path: 'cart',
    loadChildren: () => import('./features/cart/cart.routes').then((m) => m.cartFeatureRoutes),
  }, // route component standalone
];
