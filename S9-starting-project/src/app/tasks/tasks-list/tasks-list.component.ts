import { Component, computed, inject, signal } from '@angular/core';

import { TasksServiceToken } from '../../../main';
import { TaskItemComponent } from './task-item/task-item.component';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent],
})
export class TasksListComponent {
  
  private tasksService = inject(TasksServiceToken);

  private selectedFilter = signal<string>('all');
  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.tasksService.getTasks()().filter(task => task.status === 'OPEN');
      case 'in-progress':
        return this.tasksService.getTasks()().filter(task => task.status === 'IN_PROGRESS');
      case 'done':
        return this.tasksService.getTasks()().filter(task => task.status === 'DONE');
      default:
        return this.tasksService.getTasks()();
    }
  });


  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
