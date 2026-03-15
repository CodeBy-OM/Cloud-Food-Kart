import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {

  // Profile
  showProfile = false;

  // Cart
  cartCount = 0;
  private cartSub!: Subscription;

  // Notifications
  showNotifications = false;
  notifications = [
    { message: '🛒 Your order has been placed successfully' },
    { message: '🔥 Flat 20% off on orders above ₹499' },
    { message: '🍔 New items added to the menu' }
  ];

  constructor(
    public auth: AuthService,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.cartSub = this.cartService.cart$.subscribe(cart => {
      this.cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    });
  }

  ngOnDestroy(): void {
    if (this.cartSub) {
      this.cartSub.unsubscribe();
    }
  }

  // Profile
  toggleProfile() {
    this.showProfile = !this.showProfile;
    this.showNotifications = false;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  // Notifications
  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    this.showProfile = false;
  }

  // Close dropdowns on outside click
  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: Event) {
    const target = event.target as HTMLElement;

    if (!target.closest('.profile-wrapper')) {
      this.showProfile = false;
    }

    if (!target.closest('.notification-wrapper')) {
      this.showNotifications = false;
    }
  }
}
