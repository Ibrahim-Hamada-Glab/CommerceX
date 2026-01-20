import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

}
