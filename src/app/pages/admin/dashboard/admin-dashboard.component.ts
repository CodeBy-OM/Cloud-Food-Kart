import { Component, OnInit } from '@angular/core';
import { OrderDetailsService } from '../../../services/order-details.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  foodList: any[] = [];
  newFood = {
    foodName: '',
    foodPrice: '',
    foodImg: ''
  };

  constructor(private service: OrderDetailsService) {}

  ngOnInit(): void {
    this.foodList = this.service.foodDetails;
  }

  addFood() {
    if (!this.newFood.foodName || !this.newFood.foodPrice) return;

    this.foodList.push({
      ...this.newFood,
      id: this.foodList.length + 1
    });

    this.newFood = { foodName: '', foodPrice: '', foodImg: '' };
  }

  deleteFood(index: number) {
    this.foodList.splice(index, 1);
  }
}
