import { Component, effect, input, OnInit } from '@angular/core';

@Component({
  selector: 'app-shipment-detail',
  imports: [],
  templateUrl: './shipment-detail.html',
  styleUrl: './shipment-detail.css',
})
export class ShipmentDetail implements OnInit {
  // param link
  id = input.required<string>();

  //info data
  title = input<string>();

  // query param
  mode = input<string>();

  constructor() {
    effect(() => {
      console.log(
        `Chargement du dossier ${this.id()} avec le titre ${this.title()} mode present ${this.mode() ? this.mode() : 'empty'} `,
      );
    });
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
  }
}
