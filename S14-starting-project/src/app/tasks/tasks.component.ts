import { Component, computed, inject, Input, Signal } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent],
})
export class TasksComponent {

  private tasksService = inject(TasksService);

  @Input({ required: true }) userId!: string;

  get userTasks(): Signal<Task[]> {
    return computed(() => this.tasksService.allTasks().filter(t => t.userId === this.userId));
  }


}
