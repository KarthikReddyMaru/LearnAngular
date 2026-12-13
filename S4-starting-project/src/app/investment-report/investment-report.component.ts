import { Component, Input } from '@angular/core';

import { type InvestmentForm } from '../investment-form/investment-form.model';
import { type InvestmentReport } from './investment-report.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-report',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-report.component.html',
  styleUrl: './investment-report.component.css'
})
export class InvestmentReportComponent {
  @Input({ required: true }) investmentForm!: InvestmentForm;
  
  
  generateInvestmentReport(): InvestmentReport[] {
    let totalInterest = 0;
    let investment = this.investmentForm.initial_investment + this.investmentForm.annual_investment;
    let investmentReport: InvestmentReport[] = []

    for (let year = 1; year <= this.investmentForm.duration; year++) {
      
      let interest = investment * this.investmentForm.expected_return / 100;
      totalInterest += interest;

      investmentReport.push({
        year: year,
        investmentValue: investment + totalInterest,
        interest: interest,
        totalInterest: totalInterest,
        investedCapital: investment
      });

      investment += this.investmentForm.annual_investment;
    }

    return investmentReport;
  }

}
