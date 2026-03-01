import { Component, computed, effect, input, model } from '@angular/core';

@Component({
  selector: 'app-shipment-map',
  imports: [],
  templateUrl: './shipment-map.html',
  styleUrl: './shipment-map.css',
})
export class ShipmentMap {
  // Remplace @Input() set avec logique de formatage
  coordinates = input.required<string, string>({
    transform: (val: string) => val.trim().toUpperCase(),
  });

  count = model(0);

  //Input set
  constructor() {
    /**
     * ✅ REMPLAÇANT DU @Input() set
     * Cet effet s'exécute automatiquement à chaque fois
     * que 'coordinates' change de valeur.
     */
    effect(() => {
      const val = this.coordinates();
      console.log('Les coordonnées ont changé :', val);

      // Action (anciennement dans le setter)
      if (val) {
        this.performComplexAction(val);
      }
    });
  }

  private performComplexAction(coords: string) {
    // Ta logique (ex: mettre à jour la carte Google Maps)
    console.log(`Nouvelle position : ${coords}`);
  }

  increment() {
    this.count.update((c) => c + 1);
  }
}
