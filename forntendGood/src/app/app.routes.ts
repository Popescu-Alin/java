import { Routes } from '@angular/router';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { LayoutComponent } from './layout/layout.component';
import { BookDetailsComponent } from './pages/book-details/book-details.component';
import { BooksComponent } from './pages/books/books.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { CreateAccountComponent } from './pages/create-account/create-account.component';
import { LoansComponent } from './pages/loans/loans.component';
import { LoginComponent } from './pages/login/login.component';
import { UserDetailsComponent } from './pages/user-details/user-details.component';
import { UsersComponent } from './pages/users/users.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: '/books',
        pathMatch: 'full',
      },
      {
        path: 'login',
        component: LoginComponent,
        title: 'Login',
      },
      {
        path: 'create-account',
        component: CreateAccountComponent,
        title: 'Create Account',
      },
      {
        path: 'books',
        component: BooksComponent,
        title: 'Books',
      },
      {
        path: 'books/:id',
        component: BookDetailsComponent,
        title: 'Book Details',
        canActivate: [AuthGuard, AdminGuard],
      },
      {
        path: 'categories',
        component: CategoriesComponent,
        title: 'Categories',
        canActivate: [AuthGuard, AdminGuard],
      },
      {
        path: 'users',
        component: UsersComponent,
        title: 'Users',
        canActivate: [AuthGuard, AdminGuard],
      },
      {
        path: 'users/:id',
        component: UserDetailsComponent,
        title: 'User Details',
        canActivate: [AuthGuard],
      },
      {
        path: 'loans',
        component: LoansComponent,
        title: 'Loans',
        canActivate: [AuthGuard, AdminGuard],
      },
      {
        path: '**',
        redirectTo: '/books',
      },
    ],
  },
];
