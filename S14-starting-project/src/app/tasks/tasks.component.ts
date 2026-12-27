import { Component, computed, inject, Input, Signal } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';
import { TasksService } from './tasks.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, RouterLink],
})
export class TasksComponent {

  private tasksService = inject(TasksService);

  @Input({ required: true }) userId!: string;
  @Input({ transform: (val: string) => val || 'asc' }) tasksOrder: 'asc' | 'desc' = 'asc';

  get userTasks(): Signal<Task[]> {
    console.log(this.tasksOrder);
    return computed(() => this.tasksService.allTasks().filter(t => t.userId === this.userId).sort((a, b) => {
      if (this.tasksOrder == 'asc')
        return a.dueDate > b.dueDate ? 1 : -1;
      else
        return a.dueDate > b.dueDate ? -1 : 1;
    }));
  }



}
