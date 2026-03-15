import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  // ✅ CHECK LOGIN
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  // ✅ CHECK ADMIN
  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }

  // ✅ USER LOGIN
  login() {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', 'user');
  }

  loginAdmin() {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', 'admin');
  }

  // ✅ ADMIN LOGIN (OPTIONAL)
  adminLogin() {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', 'admin');
  }
getUserName(): string {
    return localStorage.getItem('username') || '';
  }
  // ✅ LOGOUT
  logout() {
    localStorage.clear();
  }
}
