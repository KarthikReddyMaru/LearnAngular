import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { InvestmentFormComponent } from './investment-form/investment-form.component';
import { InvestmentReportComponent } from './investment-report/investment-report.component';
import { InvestmentForm } from './investment-form/investment-form.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [HeaderComponent, InvestmentFormComponent, InvestmentReportComponent],
})
export class AppComponent {

  investmentForm?: InvestmentForm;

  onShowReport(investmentForm: InvestmentForm) {
    this.investmentForm = investmentForm;
  }

}
