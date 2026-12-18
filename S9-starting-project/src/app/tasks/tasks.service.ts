import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from './task.model';

// @Injectable({
//   providedIn: 'root'
// })
export class TasksService {

  private tasks = signal<Task[]>([]);

  constructor() { }

  getTasks() {
    return this.tasks.asReadonly();
  }

  addTask(data: { title: string, description: string }): void {
    this.tasks.update(tasks => {
      const newTask: Task = {
        ...data,
        id: Math.random().toString(),
        status: 'OPEN'
      };
      return [...tasks, newTask];
    });
  }

  updateTaskStatus(taskId: string, newStatus: TaskStatus): void {
    this.tasks.update((tasks) => tasks.map(task => task.id === taskId ? { ...task, status: newStatus } : task));
  }

}
