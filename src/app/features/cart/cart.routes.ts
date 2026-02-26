import { Routes } from '@angular/router';
import { Cart } from './cart';

export const cartFeatureRoutes: Routes = [
  {
    path: '',
    component: Cart, // déjà dans un chunk lazy, pas besoin de loadComponent
    children: [
      { path: '', redirectTo: 'sub1', pathMatch: 'full' }, //  en premier
      { path: 'sub1', loadComponent: () => import('./sub1/sub1').then((m) => m.Sub1) },
      { path: 'sub2', loadComponent: () => import('./sub2/sub2').then((m) => m.Sub2) },
    ],
  },
];
