import { Component } from '@angular/core';
import { DUMMY_USERS } from './dummy-user-data';
import { User } from './user/user.model';

@Component({
  standalone: false,
  selector: 'app-root',
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class App {

  users = DUMMY_USERS;
  selectedUser?: User;

  onSelectUser(user: User) {
    this.selectedUser = user;
  }
}
