import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderDetailsService {

  constructor() { }

  // fooddetails 
  
  foodDetails = [
    {
      foodId:1,
      foodName:"Paneer Grilled Sandwich",
      foodDetails:"Pan-fried masala paneer.",
      foodPrice:200,
      foodImg:"https://res.cloudinary.com/dvcyn9ave/image/upload/v1766440434/tandoori_paneer_tikka_recipe_00_9c405782-d587-4296-a60f-d310e44b22f7_zjtdib.webp"
    },
    
    {
      foodId:2,
      foodName:"Veggie Supreme",
      foodDetails:"Onion| Green Capsicum|Mushroom |black olives , sweet corn , Red Paprika topped with Cheese",
      foodPrice:369,
      foodImg:"https://res.cloudinary.com/dvcyn9ave/image/upload/v1766440433/chg8_B_020924_wlq3aq.jpg"
    },
    {
      foodId:3,
      foodName:"Paneer Burger",
      foodDetails:"panner",
      foodPrice:149,
      foodImg:"https://res.cloudinary.com/dvcyn9ave/image/upload/v1766440433/images_xjvhu4.jpg"
    },
    {
      foodId:4,
      foodName:"Veg Masala Roll In Naan",
      foodDetails:"A homely mix of mashed potato and veggies, seasoned with Indian spices. A filling sure to take you back to mom's kitchen.",
      foodPrice:140,
      foodImg:"https://res.cloudinary.com/dvcyn9ave/image/upload/v1766440433/Paneer-kathi-Roll-Featured-1_qw3jnx.jpg"
    },
    {
      foodId:5,
      foodName:"Indulgence Brownie",
      foodDetails:"(Eggless) Indulge in richly decadent chocolate brownie crafted with love & topped with bitter-sweet chocolate that provides ultra-rich chocolate experience.",
      foodPrice:105,
      foodImg:"https://res.cloudinary.com/dvcyn9ave/image/upload/v1766440434/chocolate-brownies-recipe_w1p5f3.webp"
    },
    {
      foodId:6,
      foodName:"Oreo Cheesecake Ice Cream",
      foodDetails:"Oreo ice cream",
      foodPrice:219,
      foodImg:"https://res.cloudinary.com/dvcyn9ave/image/upload/v1766440435/Eggnog-Oreo-Cheesecake-Ice-Cream-A-baJillian-Recipes-9_qjd0jj.jpg"
    }
  ]

}
