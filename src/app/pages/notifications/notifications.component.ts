import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {

  notifications = [
    { message: '🛒 Your order has been placed successfully' },
    { message: '🔥 Flat 20% off on orders above ₹499' },
    { message: '🍔 New items added to the menu' }
  ];

  ngOnInit(): void {}
}
