import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent implements OnInit {

  profileImage: string | null = null;

  user = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  ngOnInit(): void {
    const savedUser = localStorage.getItem('userProfile');
    const savedImage = localStorage.getItem('profileImage');

    if (savedUser) this.user = JSON.parse(savedUser);
    if (savedImage) this.profileImage = savedImage;
  }

  onImageChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.profileImage = reader.result as string;
      localStorage.setItem('profileImage', this.profileImage);
    };
    reader.readAsDataURL(file);
  }

  saveProfile() {
    localStorage.setItem('userProfile', JSON.stringify(this.user));
    alert('Profile updated successfully!');
  }
}
