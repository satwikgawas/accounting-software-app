import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Invoices } from './pages/invoices/invoices';
import { Expenses } from './pages/expenses/expenses';
import { Reports } from './pages/reports/reports';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'invoices',
    component: Invoices,
  },
  {
    path: 'expenses',
    component: Expenses,
  },
  {
    path: 'reports',
    component: Reports,
  },
];
