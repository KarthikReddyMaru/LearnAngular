import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { type InvestmentForm } from './investment-form.model'

@Component({
  selector: 'app-investment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './investment-form.component.html',
  styleUrl: './investment-form.component.css'
})
export class InvestmentFormComponent {

  @Output() showReport = new EventEmitter<InvestmentForm>();

  investmentForm: InvestmentForm = {
    initial_investment: 0, annual_investment: 0, expected_return: 0, duration: 0
  };

  onSubmit() {
    this.showReport.emit(this.investmentForm);
    this.investmentForm = {
      initial_investment: 0, annual_investment: 0, expected_return: 0, duration: 0
    };
  }


}
