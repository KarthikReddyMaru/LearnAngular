import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../task/task.model';

@Component({
  standalone: false,
  selector: 'app-add-task',
  styleUrl: './add-task.component.css',
  templateUrl: './add-task.component.html',
})
export class AddTaskComponent {

  @Input({ required: true }) userId !: string;

  @Output() addTask = new EventEmitter<Task>();
  @Output() cancelEvent = new EventEmitter();

  enteredTitle = ''
  enteredSummary = ''
  enteredDate = ''

  onSubmit() : void {
    const newTask =  {
      id: new Date().getMilliseconds() + "",
      userId: this.userId,
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enteredDate
    };
    this.addTask.emit(newTask);
  }

  onCancel() {
    this.cancelEvent.emit()
  }  
}
