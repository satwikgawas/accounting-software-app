import { Component } from '@angular/core';
import { Expense } from '../../models/expense.model';
import { FormsModule } from '@angular/forms';
import { AccountingService } from '../../core/services/accounting.service';

@Component({
  selector: 'app-expenses',
  imports: [FormsModule],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css',
})
export class Expenses {
  expenses: Expense[] = [];

  title: string = '';
  amount: number = 0;
  editMode: boolean = false;
  editId!: number;

  constructor(private accountingService: AccountingService) {}

  addExpense() {
    if (!this.title || this.amount <= 0) return;
    const id = Date.now();
    this.expenses.push({
      id,
      title: this.title,
      amount: this.amount,
      date: new Date().toDateString(),
    });
    this.accountingService.addExpense(id, this.amount);
    this.resetForm();
  }

  editExpense(exp: Expense) {
    this.editMode = true;
    this.editId = exp.id;
    this.title = exp.title;
    this.amount = exp.amount;
  }

  updateExpense() {
    const index = this.expenses.findIndex((exp) => exp.id === this.editId);
    if (index !== -1) {
      this.expenses[index].title = this.title;
      this.expenses[index].amount = this.amount;
      this.accountingService.updateExpense(this.editId, this.amount);
      this.resetForm();
    }
  }

  deleteExpense(id: number) {
    this.expenses = this.expenses.filter((exp) => exp.id !== id);
    this.accountingService.deleteExpense(id);
  }

  resetForm() {
    this.title = '';
    this.amount = 0;
    this.editMode = false;
    this.editId = 0;
  }
}
