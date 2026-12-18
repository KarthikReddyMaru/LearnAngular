import { Injectable, signal } from '@angular/core';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  private tasks = signal<Task[]>([]);

  constructor() { }

  getTasks() {
    return this.tasks.asReadonly();
  }

  addTask(data: { title: string, description: string }) {
    this.tasks.update(tasks => {
      const newTask: Task = {
        ...data,
        id: Math.random().toString(),
        status: 'OPEN'
      };
      return [...tasks, newTask];
    });
  }

}
