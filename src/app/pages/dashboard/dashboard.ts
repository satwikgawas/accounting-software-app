import { AfterViewInit, Component } from '@angular/core';
import { AccountingService } from '../../core/services/accounting.service';
import { Chart } from 'chart.js/auto';
import { effect } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {
  chart: Chart | undefined;

  constructor(public accountingService: AccountingService) {
    effect(() => {
      this.accountingService.totalIncome();
      this.accountingService.totalExpense();
      this.accountingService.profit();
      this.loadChart();
    });
  }

  ngAfterViewInit() {
    this.loadChart();
  }

  loadChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart('incomeExpenseChart', {
      type: 'bar',
      data: {
        labels: ['Income', 'Expense'],
        datasets: [
          {
            label: 'Amount',
            data: [this.accountingService.totalIncome(), this.accountingService.totalExpense()],
            backgroundColor: ['#16a34a', '#dc2626'],
          },
        ],
      },
    });
  }
}
