import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Highlight } from '../../shared/directives/highlight';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, Highlight],
  /*
    Note: In Angular 21, standalone components are default,
    so no need to explicitly set `standalone: true`.
  */
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {}
