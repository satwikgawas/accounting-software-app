import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AccountingService {
  private incomeMap = signal<Map<number, number>>(new Map());
  private expenseMap = signal<Map<number, number>>(new Map());

  // ============== Income =====================
  addIncome(id: number, amount: number) {
    this.incomeMap.update((map) => new Map(map).set(id, amount));
  }

  updateIncome(id: number, amount: number) {
    this.incomeMap.update((map) => new Map(map).set(id, amount));
  }

  deleteIncome(id: number) {
    this.incomeMap.update((map) => {
      const newMap = new Map(map);
      newMap.delete(id);
      return newMap;
    });
  }

  // ============== Expense =====================
  addExpense(id: number, amount: number) {
    this.expenseMap.update((map) => new Map(map).set(id, amount));
  }

  updateExpense(id: number, amount: number) {
    this.expenseMap.update((map) => new Map(map).set(id, amount));
  }

  deleteExpense(id: number) {
    this.expenseMap.update((map) => {
      const newMap = new Map(map);
      newMap.delete(id);
      return newMap;
    });
  }

  // ============== Computed Value =======================
  totalIncome = computed((): number => {
    return Array.from(this.incomeMap().values()).reduce((a, b) => a + b, 0);
  });

  totalExpense = computed((): number => {
    return Array.from(this.expenseMap().values()).reduce((a, b) => a + b, 0);
  });

  profit = computed((): number => {
    return this.totalIncome() - this.totalExpense();
  });
}
