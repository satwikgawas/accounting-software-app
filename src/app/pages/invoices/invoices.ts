import { Component } from '@angular/core';
import { Invoice } from '../../models/invoice.model';
import { FormsModule } from '@angular/forms';
import { AccountingService } from '../../core/services/accounting.service';

@Component({
  selector: 'app-invoices',
  imports: [FormsModule],
  templateUrl: './invoices.html',
  styleUrl: './invoices.css',
})
export class Invoices {
  invoices: Invoice[] = [];

  clientName: string = '';
  amount: number = 0;
  editMode: boolean = false;
  editId!: number;

  constructor(private accountingService: AccountingService) {}

  addInvoice() {
    if (!this.clientName || this.amount <= 0) return;
    const id = Date.now();
    this.invoices.push({
      id,
      client: this.clientName,
      amount: this.amount,
      date: new Date().toDateString(),
    });
    this.accountingService.addIncome(id, this.amount);
    this.resetForm();
  }

  editInvoice(invoice: Invoice) {
    this.editMode = true;
    this.editId = invoice.id;
    this.clientName = invoice.client;
    this.amount = invoice.amount;
  }

  updateInvoice() {
    const index = this.invoices.findIndex((i) => i.id === this.editId);
    if (index !== -1) {
      this.invoices[index].client = this.clientName;
      this.invoices[index].amount = this.amount;
      this.accountingService.updateIncome(this.editId, this.amount);
      this.resetForm();
    }
  }

  deleteInvoice(id: number) {
    this.invoices = this.invoices.filter((i) => i.id !== id);
    this.accountingService.deleteIncome(id);
  }
  resetForm() {
    this.clientName = '';
    this.amount = 0;
    this.editMode = false;
    this.editId = 0;
  }
}
