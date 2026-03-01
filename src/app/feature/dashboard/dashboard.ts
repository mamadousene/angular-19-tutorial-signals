import { Component, signal } from '@angular/core';
import { ShipmentMap } from '../shipment-map/shipment-map';

@Component({
  selector: 'app-dashboard',
  imports: [ShipmentMap],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  count = signal(0);
}
