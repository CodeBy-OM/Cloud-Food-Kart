import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  profileImage: string | null = null;

  user = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  ngOnInit(): void {
    // Load saved profile data
    const savedUser = localStorage.getItem('userProfile');
    const savedImage = localStorage.getItem('profileImage');

    if (savedUser) {
      this.user = JSON.parse(savedUser);
    } else {
      // default values (first time only)
      this.user = {
        name: 'Rahul Gupta',
        email: 'rahul@gmail.com',
        phone: '9876543210',
        address: 'Ghaziabad'
      };
    }

    if (savedImage) {
      this.profileImage = savedImage;
    }
  }

  onImageChange(event: any) {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.profileImage = reader.result as string;
        localStorage.setItem('profileImage', this.profileImage);
      };
      reader.readAsDataURL(file);
    }
  }

  saveProfile() {
    localStorage.setItem('userProfile', JSON.stringify(this.user));
    alert('Profile updated successfully!');
  }
}
