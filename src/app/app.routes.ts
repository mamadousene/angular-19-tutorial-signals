import { Routes } from '@angular/router';
import { ShipmentDetail } from './features/shipment-detail/shipment-detail';

export const routes: Routes = [
  {
    path: 'shipment/:id',
    component: ShipmentDetail,
    data: { title: 'Shipment Detail' },
  },
];
