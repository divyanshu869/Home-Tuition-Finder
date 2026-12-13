import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-my-request',
  styleUrl: './my-request.css',
  templateUrl: './my-request.html',
})
export class MyRequest implements OnInit {

  requests: any[] = [];

  selectedFilter = 'All Requests';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {

    const savedUser = localStorage.getItem('loggedInUser');

    if (!savedUser) {
      alert('Please login first');
      return;
    }

    const student = JSON.parse(savedUser);

    this.http.get<any[]>(
      `https://home-tuition-finder-production.up.railway.app/api/student-requests/student/${student.id}`
    ).subscribe({
      next: (data) => {
        this.requests = data;
      },
      error: (error) => {
        console.error(error);
        alert('Unable to load requests');
      }
    });
  }

  get filteredRequests() {

    if (this.selectedFilter === 'All Requests') {
      return this.requests;
    }

    return this.requests.filter(
      request =>
        request.status?.toLowerCase() ===
        this.selectedFilter.toLowerCase()
    );
  }
}