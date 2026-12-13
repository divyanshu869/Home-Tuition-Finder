
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})
export class Settings {

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  activeSetting = '';
  isEditing = false;

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  showDeleteConfirmation = false;
  deletePassword = '';
  isDeleting = false;

  isDarkMode = localStorage.getItem('theme') === 'dark';

  user = JSON.parse(localStorage.getItem('loggedInUser') || '{}');

  saveChanges(): void {
    localStorage.setItem('loggedInUser', JSON.stringify(this.user));
    this.isEditing = false;
  }

  updatePassword(): void {
    if (this.currentPassword !== this.user.password) {
      alert('current password is incorrect');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      alert('new password and confirm password do not match');
      return;
    }

    const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');

    const accountIndex = accounts.findIndex(
      (account: any) => account.email === this.user.email
    );

    if (accountIndex === -1) {
      alert('account not found');
      return;
    }

    accounts[accountIndex].password = this.newPassword;

    localStorage.setItem('accounts', JSON.stringify(accounts));
    this.user.password = this.newPassword;
    localStorage.setItem('loggedInUser', JSON.stringify(this.user));

    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';

    alert('Password updated successfully');
  }

  deleteAccount(): void {

    if (!this.deletePassword) {
      alert('Please enter your password');
      return;
    }

    if (!this.user.id) {
      alert('User account not found. Please login again.');
      return;
    }

    this.isDeleting = true;

    this.http.delete<any>(
      `https://home-tuition-finder-production.up.railway.app/api/users/${this.user.id}`,
      {
        body: {
          password: this.deletePassword
        }
      }
    ).subscribe({

      next: (response) => {
        alert(response.message);

        localStorage.removeItem('loggedInUser');

        this.deletePassword = '';
        this.showDeleteConfirmation = false;

        this.router.navigate(['/login']);
      },

      error: (error) => {
        console.error(error);

        if (error.status === 401) {
          alert('Incorrect password. Please try again.');
        } else if (error.status === 404) {
          alert('Account not found.');
        } else {
          alert('Unable to delete account. Please try again.');
        }

        this.isDeleting = false;
      }

    });
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;

    localStorage.setItem(
      'theme',
      this.isDarkMode ? 'dark' : 'light'
    );

    document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

}
