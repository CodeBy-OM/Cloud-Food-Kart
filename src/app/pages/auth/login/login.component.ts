import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']   // ✅ THIS MUST EXIST
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}
  
login() {
  const name = this.email.split('@')[0];

  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('username', name);

  // ✅ ADMIN CHECK (example)
  if (this.email === 'admin@gmail.com') {
    localStorage.setItem('role', 'admin');
    this.router.navigate(['/admin']);
  } else {
    localStorage.setItem('role', 'user');
    this.router.navigate(['/home']);
  }
}
}