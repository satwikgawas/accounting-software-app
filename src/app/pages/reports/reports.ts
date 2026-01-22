import { Component, OnInit } from '@angular/core';
import { AccountingService } from '../../core/services/accounting.service';

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {
  constructor(public accountingService: AccountingService) {}
}
