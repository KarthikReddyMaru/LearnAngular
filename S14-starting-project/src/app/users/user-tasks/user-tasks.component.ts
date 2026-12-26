import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { UsersService } from '../users.service';
import { User } from '../user/user.model';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
})
export class UserTasksComponent {
  
  private usersService = inject(UsersService);
  
  @Input({ required: true }) userId!: string;
  
  get user(): User | undefined {
    return this.usersService.users.find(u => u.id === this.userId);
  }

}
