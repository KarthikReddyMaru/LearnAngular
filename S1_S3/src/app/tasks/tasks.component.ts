import { Component, inject, Input } from '@angular/core';
import { User } from '../user/user.model';
import { Task } from './task/task.model';
import { TaskService } from './tasks.service';

@Component({
  standalone: false,
  selector: 'app-tasks',
  styleUrl: './tasks.component.css',
  templateUrl: './tasks.component.html',
})
export class TasksComponent {

  @Input({ required: true }) user!: User;  
  private taskService = inject(TaskService);

  createTask = false

  get userTasks() : Task[] {
    return this.taskService.getUserTasks(this.user.id);
  }

  onCancelAddTask() {
    this.createTask = false;
  }
  
  onAddingTask() {
    this.createTask = true  
  }

  onAddTask(task: Task) {
    this.taskService.addTask(task);
    this.createTask = false
  }

}
