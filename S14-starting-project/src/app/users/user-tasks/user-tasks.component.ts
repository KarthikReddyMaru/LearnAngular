import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { UsersService } from '../users.service';
import { User } from '../user/user.model';
import { ActivatedRoute, RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
  imports: [RouterOutlet, RouterLink],
})
export class UserTasksComponent implements OnInit {

  private usersService = inject(UsersService);
  private activatedRoute = inject(ActivatedRoute);

  // @Input({ required: true }) userId!: string;
  public user?: User;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(paramMap => {
      const userId = paramMap.get('userId');
      this.user = this.usersService.users.find(u => u.id === userId);
    })
  }
}
