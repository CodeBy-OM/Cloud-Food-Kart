import { Component, Input } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {

  @Input() product: any;

  constructor(public cartService: CartService) {}

  add() {
    this.cartService.add(this.product);
  }

  remove() {
    this.cartService.remove(this.product);
  }

  qty(): number {
    return this.cartService.getQty(this.product.foodId);
  }
}
