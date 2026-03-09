import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-users',
  templateUrl: './users.html'
})
export class UsersComponent implements OnInit {

  users: any;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getAllUsers().subscribe(data => {
      this.users = data;
    });
  }

}