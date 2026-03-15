import { Component, OnInit } from '@angular/core';
import { OrderDetailsService } from 'src/app/services/order-details.service';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  foodData: any[] = [];

  constructor(private service:OrderDetailsService) { }

  ngOnInit(): void {
    this.foodData = this.service.foodDetails;
    console.log('MENU LIST:', this.foodData);
  }
  trackByFoodId(index: number, item: any): number {
  return item.foodId;
}
}
