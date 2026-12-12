import { Component } from '@angular/core';
import { UserApi } from '../services/user-api';
import { OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList implements OnInit {
  constructor(private userApi: UserApi){}

  ngOnInit(): void {
    this.userApi.getUsers().subscribe(data => {
      console.log (data)
    });
  }
}
