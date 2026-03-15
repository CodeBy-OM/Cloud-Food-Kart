import { Component, OnInit } from '@angular/core';
import { OrderDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private service: OrderDetailsService) { }

  foodData: any;

  // 🔹 Banner slideshow images
  bannerImages: string[] = [
    'assets/img/bannerimg1.jpg',
    'assets/img/bannerimg2.jpg',
    'assets/img/bannerimg3.jpg',
    'assets/img/bannerimg4.jpg'
  ];

  currentIndex = 0;

  ngOnInit(): void {
    // Food data
    this.foodData = this.service.foodDetails;

    // Slideshow auto change
    setInterval(() => {
      this.currentIndex =
        (this.currentIndex + 1) % this.bannerImages.length;
    }, 3000); // every 3 seconds
  }
}

