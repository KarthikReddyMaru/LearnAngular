import { Component, Input } from '@angular/core';
import { TaskService } from '../tasks.service';
import { Task } from './task.model';

@Component({
  standalone: false,
  selector: 'app-task',
  styleUrl: './task.component.css',
  templateUrl: './task.component.html',
})
export class TaskComponent {

  @Input({ required: true }) task!: Task;
  constructor(private taskService: TaskService) {}

  onCompleteTask() {
    this.taskService.removeTask(this.task.id);
  }
  
}
