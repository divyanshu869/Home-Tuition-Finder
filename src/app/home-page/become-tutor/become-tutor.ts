
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-become-tutor',
  styleUrl: './become-tutor.css',
  templateUrl: './become-tutor.html',
})
export class BecomeTutor implements OnInit {

  constructor(
    private router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {

    const savedUser = localStorage.getItem('loggedInUser');

    if (savedUser) {

      const user = JSON.parse(savedUser);

      this.userId = user.id;

      this.userInitial =
        user.name?.charAt(0).toUpperCase() || 'U';

    } else {

      alert('Please login first');
      this.router.navigate(['/login']);

    }
  }

  userInitial = 'U';
  userId = 0;

  isMenuOpen = false;

  isLoadingProfile = true;
  isProfileCreated = false;

  requests: any[] = [];

  // Currently updating request ID
  updatingRequestId: number | null = null;

  fullName = '';
  phone = '';
  subject = '';
  classes = '';
  medium = '';
  experience = '';
  location = '';
  about = '';

  // Page load hone par profile check hogi
  ngOnInit(): void {

    if (this.userId) {
      this.checkTutorProfile();
    }

  }

  // Check whether teacher profile already exists
  checkTutorProfile(): void {

    this.http.get<any[]>(
      'https://home-tuition-finder-production.up.railway.app/api/tutor-profiles'
    ).subscribe({

      next: (profiles) => {

        this.isProfileCreated = profiles.some(
          profile =>
            Number(profile.userId) === Number(this.userId)
        );

        this.isLoadingProfile = false;

        this.cdr.detectChanges();

        if (this.isProfileCreated) {
          this.loadTeacherRequests();
        }

      },

      error: (error) => {

        console.error(error);

        this.isLoadingProfile = false;

        this.cdr.detectChanges();

        alert('Unable to check tutor profile');

      }

    });

  }

  // Load requests received by teacher
  loadTeacherRequests(): void {

    this.http.get<any[]>(
      `https://home-tuition-finder-production.up.railway.app/api/student-requests/teacher/${this.userId}`
    ).subscribe({

      next: (data) => {

        this.requests = data;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(error);

        this.cdr.detectChanges();

        alert('Unable to load student requests');

      }

    });

  }

  // Accept or Reject Student Request
  updateRequestStatus(
    request: any,
    status: 'ACCEPTED' | 'REJECTED'
  ): void {

    if (request.status !== 'PENDING') {
      return;
    }

    const confirmed = confirm(
      `Are you sure you want to ${status.toLowerCase()} this request?`
    );

    if (!confirmed) {
      return;
    }

    this.updatingRequestId = request.requestId;

    this.http.put<any>(
      `https://home-tuition-finder-production.up.railway.app/api/student-requests/${request.requestId}/status?teacherId=${this.userId}`,
      { status: status }
    ).subscribe({

      next: (response) => {

        request.status = response.status;

        this.updatingRequestId = null;

        this.cdr.detectChanges();

        alert(response.message);

      },

      error: (error) => {

        console.error(error);

        this.updatingRequestId = null;

        this.cdr.detectChanges();

        alert(
          error.error?.message ||
          'Unable to update request status'
        );

      }

    });

  }

  toggleMenu(): void {

    this.isMenuOpen = !this.isMenuOpen;

  }

  signOut(): void {

    localStorage.removeItem('loggedInUser');

    this.router.navigate(['/login']);

  }

  // Create tutor profile
  createProfile(): void {

    if (this.fullName.trim() === '') {
      alert('Please enter full name!');
      return;
    }

    if (this.phone.trim() === '') {
      alert('Enter phone number');
      return;
    }

    if (this.subject.trim() === '') {
      alert('Enter your subject');
      return;
    }

    if (this.classes.trim() === '') {
      alert('Enter class');
      return;
    }

    if (this.medium.trim() === '') {
      alert('Enter medium');
      return;
    }

    if (this.experience.trim() === '') {
      alert('Enter experience');
      return;
    }

    if (this.location.trim() === '') {
      alert('Enter your location');
      return;
    }

    if (this.about.trim() === '') {
      alert('Enter about you');
      return;
    }

    const savedUser = localStorage.getItem('loggedInUser');

    if (!savedUser) {

      alert('Please login first');

      this.router.navigate(['/login']);

      return;
    }

    const user = JSON.parse(savedUser);

    const profile = {

      phone: this.phone,
      subject: this.subject,
      classes: this.classes,
      medium: this.medium,
      experience: this.experience,
      location: this.location,
      about: this.about

    };

    this.http.post(
      `https://home-tuition-finder-production.up.railway.app/api/tutor-profiles/${user.id}`,
      profile
    ).subscribe({

      next: (response: any) => {

        alert('Tutor Profile Created Successfully!');

        console.log(response);

        this.isProfileCreated = true;

        this.cdr.detectChanges();

        this.loadTeacherRequests();

      },

      error: (error) => {

        console.error(error);

        this.cdr.detectChanges();

        alert(
          error.error?.message ||
          'Profile could not be saved'
        );

      }

    });

  }

}
