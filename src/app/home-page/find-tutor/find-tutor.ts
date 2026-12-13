
import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-find-tutor',
  styleUrl: './find-tutor.css',
  templateUrl: './find-tutor.html',
})
export class FindTutor {

  userInitial = 'U';
  selectedFilter = 'All';

  searchLocation = '';
  selectedClass = '';
  selectedMedium = '';

  teachers: any[] = [];
  searchREsults: any[] = [];

  isMenuOpen = false;

  constructor(
    private router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {
    const savedUser = localStorage.getItem('loggedInUser');

    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.userInitial = user.name?.charAt(0).toUpperCase() || 'U';
    }

    this.loadTeachers();
  }

  loadTeachers(): void {
    this.http.get<any[]>('https://home-tuition-finder-production.up.railway.app/api/tutor-profiles')
      .subscribe({
        next: (data) => {
          this.teachers = data;
          this.searchTutor();
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);
          alert('Unable to load teachers');
        }
      });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  selectFilter(subject: string): void {
    this.selectedFilter = subject;
    this.searchTutor();
  }

  searchTutor(): void {

    let results = [...this.teachers];

    if (this.selectedFilter !== 'All') {
      results = results.filter(
        teacher => teacher.subject === this.selectedFilter
      );
    }

    if (this.searchLocation.trim()) {
      results = results.filter(teacher =>
        teacher.location?.toLowerCase()
          .includes(this.searchLocation.trim().toLowerCase())
      );
    }

    if (this.selectedClass) {
      results = results.filter(
        teacher => teacher.classes === this.selectedClass
      );
    }

    if (this.selectedMedium) {
      results = results.filter(
        teacher => teacher.medium === this.selectedMedium
      );
    }

    this.searchREsults = results;
  }

  signOut(): void {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }
  
  sendRequest(teacher: any): void {

  const savedUser = localStorage.getItem('loggedInUser');
  const student = JSON.parse(savedUser || '{}');

  const requestData = {
    studentId: student.id,
    teacherId: teacher.id
  };

  this.http.post<any>(
    'https://home-tuition-finder-production.up.railway.app/api/student-requests',
    requestData
  ).subscribe({
    next: (response) => {
      alert(response.message);
    },
    error: (error) => {
      console.error(error);
      alert(error.error?.message || 'Request failed');
    }
  });
}
  
}

