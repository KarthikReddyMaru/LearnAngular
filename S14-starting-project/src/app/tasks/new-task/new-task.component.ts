import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {

  userId = input.required<string>();
  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDate = signal('');
  isSubmittingTheForm = false;

  private tasksService = inject(TasksService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle(),
        summary: this.enteredSummary(),
        date: this.enteredDate(),
      },
      this.userId()
    );
    this.isSubmittingTheForm = true;
    this.router.navigate(['/users', this.userId(), 'tasks'], { replaceUrl: false })
  }

  onCancel() {
    this.router.navigate(['../'], {
      relativeTo: this.activatedRoute
    });
  }
}
