import { Component, inject, Input } from '@angular/core';
import { ModalComponent } from '../modal.component';
import { ErrorService } from './error.service';

@Component({
  selector: 'app-error-modal',
  standalone: true,
  imports: [ModalComponent],
  templateUrl: './error-modal.component.html',
  styleUrl: './error-modal.component.css'
})
export class ErrorModalComponent {

  private errorService = inject(ErrorService);
  
  @Input({ required: true }) title!: string;
  @Input({ required: true }) message!: string;

  onClearError() {
    this.errorService.clearError();
  }
}
