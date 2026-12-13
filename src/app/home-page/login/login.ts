
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  private apiUrl = 'https://home-tuition-finder-production.up.railway.app/api/users';

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  email = '';
  password = '';

  isSignUp = false;
  name = '';
  mobile = '';
  location = '';
  role = 'student';

  showPassword = false;

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword
  }

  showSignUp(): void {
    this.isSignUp = true;
  }

  showLogin(): void {
    this.isSignUp = false;
    this.role = 'student';
  }

  signUp(): void {

    if (!this.name || !this.email || !this.password) {
      alert('Please fill all fields');
      return;
    }

    const newUser = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.http.post<any>(this.apiUrl, newUser).subscribe({
      next: (response) => {
        alert('Account created successfully');

        this.email = response.email;
        this.password = '';
        this.name = '';

        this.showLogin();
      },
      error: (error) => {
        console.error(error);
        alert(error.error?.message || 'Registration failed');
      }
    });
  }

  login(): void {

    if (!this.email || !this.password) {
      alert('Please enter email and password');
      return;
    }

    const credentials = {
      email: this.email,
      password: this.password
    };

    this.http.post<any>(
      this.apiUrl + '/login',
      credentials
    ).subscribe({
      next: (account) => {

        if (account.role !== this.role) {
          alert('Please select the correct role');
          return;
        }

        localStorage.setItem(
          'loggedInUser',
          JSON.stringify(account)
        );

        if (account.role === 'student') {
          this.router.navigate(['/find-tutor']);
        } else if (account.role === 'teacher') {
          this.router.navigate(['/become-tutor']);
        }
      },
      error: (error) => {
        console.error(error);
        alert('Incorrect email or password');
      }
    });
  }
}
