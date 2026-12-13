import { Injectable } from "@angular/core";
import { Task } from "./task/task.model";


@Injectable({ providedIn: 'root' })
export class TaskService {

  private tasks: Task[] = [];
  private dummyTasks: Task[] = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary:
        'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary:
        'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    },
  ];

  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (!tasks) {
      this.tasks = this.dummyTasks;
      this.saveToLocalStorage(this.tasks);
    } else
      this.tasks = JSON.parse(tasks);
  }

  getTasks() {
    return this.tasks;
  }

  getUserTasks(id: string) {
    return this.tasks.filter(t => t.userId === id); 
  }

  removeTask(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveToLocalStorage(this.tasks);
  }

  addTask(task: Task) {
    this.tasks.unshift(task);
    this.saveToLocalStorage(this.tasks);
  }

  saveToLocalStorage(tasks: Task[]) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
}