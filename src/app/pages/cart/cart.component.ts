import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];
  totalItems = 0;
  totalAmount = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cartItems = cart;
      this.calculateTotals();
    });
  }

  calculateTotals() {
    this.totalItems = 0;
    this.totalAmount = 0;

    for (let item of this.cartItems) {
      this.totalItems += item.qty;
      this.totalAmount += item.foodPrice * item.qty;
    }
  }
}
