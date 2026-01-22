import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { LoanDTO } from '../../models/loan-dto.model';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
import { LoanService } from '../../services/loan.service';
import { SnackbarService } from '../../services/snakbar.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule, CardModule, TableModule, ButtonModule],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css',
})
export class UserDetailsComponent implements OnInit {
  user: User | null = null;
  loans: LoanDTO[] = [];
  loading: boolean = false;
  loadingLoans: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private loanService: LoanService,
    private snackbarService: SnackbarService,
    private authService: AuthService
  ) {}

  async ngOnInit(): Promise<void> {
    const userId = this.route.snapshot.paramMap.get('id');
    if (userId) {
      await this.loadUser(parseInt(userId, 10));
    }
  }

  async loadUser(userId: number): Promise<void> {
    this.loading = true;
    try {
      if (this.isAdmin()) {
        this.user = await this.userService.getUserById(userId);
      } else {
        this.user = await this.userService.getCurrentUser();
      }
      if (this.user?.id) {
        await this.loadLoans(this.user.id);
      }
    } catch (error) {
      this.snackbarService.genericError('Failed to load user details');
      this.user = null;
    } finally {
      this.loading = false;
    }
  }

  async loadLoans(userId: number): Promise<void> {
    this.loadingLoans = true;
    try {
      this.loans = await this.loanService.getLoansByUserId(userId);
    } catch (error) {
      this.snackbarService.genericError('Failed to load loans');
      this.loans = [];
    } finally {
      this.loadingLoans = false;
    }
  }

  isAdmin(): boolean {
    const currentUser = this.authService.getCurrentUser();
    return currentUser?.role === 'admin';
  }

  goBack(): void {
    if (this.isAdmin()) {
      this.router.navigate(['/users']);
    } else {
      this.router.navigate(['/books']);
    }
  }

  isLoanPastDue(loan: LoanDTO): boolean {
    if (!loan.dueDate || loan.returnedDate) {
      return false;
    }
    const dueDate = new Date(loan.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  }

  getLoanPenalty(loan: LoanDTO): string {
    if (loan.returnedDate || !loan.dueDate) {
      return 'No penalty';
    }

    const dueDate = new Date(loan.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    if (dueDate >= today) {
      return 'No penalty';
    }

    const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
    const penaltyPerDay = loan.penaltyPerDay || 0;

    if (penaltyPerDay === 0) {
      return 'No penalty';
    }

    const totalPenalty = daysOverdue * penaltyPerDay;

    return totalPenalty.toFixed(2);
  }
}
