import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  /*
    Note: In Angular 21, standalone components are default,
    so no need to explicitly set `standalone: true`.
  */
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './cart.html',
})
export class Cart {}
