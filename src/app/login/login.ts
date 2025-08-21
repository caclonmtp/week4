import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login { // Renamed from LoginComponent
  loginData = {
    email: '',
    password: ''
  };
  errorMessage: string = '';

  private users = [
    { email: 'user1@test.com', password: 'password1' },
    { email: 'user2@test.com', password: 'password2' },
    { email: 'user3@test.com', password: 'password3' }
  ];

  constructor(private router: Router) {}

  login() {
    const user = this.users.find(u => u.email === this.loginData.email && u.password === this.loginData.password);

    if (user) {
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage = 'Invalid email or password.';
    }
  }
}