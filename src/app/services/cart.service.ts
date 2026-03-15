import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: any[] = [];
  cart$ = new BehaviorSubject<any[]>([]);

add(product: any) {
  const index = this.cart.findIndex(i => i.foodId === product.foodId);

  if (index !== -1) {
    this.cart[index] = { ...this.cart[index], qty: this.cart[index].qty + 1 };
  } else {
    this.cart = [...this.cart, { ...product, qty: 1 }];
  }

  console.log('CART UPDATED:', this.cart); // 🔥 DEBUG
  this.cart$.next([...this.cart]);
}


  remove(product: any) {
    const item = this.cart.find(i => i.foodId === product.foodId);
    if (!item) return;

    item.qty--;

    if (item.qty === 0) {
      this.cart = this.cart.filter(i => i.foodId !== product.foodId);
    }

    this.cart$.next(this.cart);
  }

  getQty(foodId: number): number {
    return this.cart.find(i => i.foodId === foodId)?.qty || 0;
  }

  totalItems(): number {
    return this.cart.reduce((sum, i) => sum + i.qty, 0);
  }
}
