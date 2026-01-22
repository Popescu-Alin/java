import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { GenericConfirmationModalComponent } from '../../components/generic-confirmation-modal/generic-confirmation-modal.component';
import { LoanDTO } from '../../models/loan-dto.model';
import { LoanSearchParams } from '../../models/loan-search-params.model';
import { AuthService } from '../../services/auth.service';
import { LoanService } from '../../services/loan.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-loans',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    CardModule,
    InputTextModule,
    ButtonModule,
    CheckboxModule,
    GenericConfirmationModalComponent,
  ],
  templateUrl: './loans.component.html',
  styleUrl: './loans.component.css',
})
export class LoansComponent implements OnInit {
  loans: LoanDTO[] = [];
  loading: boolean = false;
  totalItems: number = 0;
  totalPages: number = 0;
  currentPage: number = 0;
  pageSize: number = 10;

  searchBookName: string = '';
  searchUserFullName: string = '';
  isPastDue: boolean = false;

  showDeleteModal: boolean = false;
  loanToDelete: number | null = null;
  deleteLoading: boolean = false;

  constructor(
    private loanService: LoanService,
    private snackbarService: SnackbarService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadLoans();
  }

  async loadLoans(): Promise<void> {
    if (this.loading) {
      return;
    }

    this.loading = true;
    try {
      const params: LoanSearchParams = {
        page: this.currentPage,
        size: this.pageSize,
      };

      if (this.searchBookName.trim()) {
        params.bookName = this.searchBookName.trim();
      }
      if (this.searchUserFullName.trim()) {
        params.userFullName = this.searchUserFullName.trim();
      }
      if (this.isPastDue) {
        params.isPastDue = true;
      }

      const response = await this.loanService.getAllLoans(params);
      this.loans = response.loans || [];
      this.totalItems = response.totalItems || 0;
      this.totalPages = response.totalPages || 0;

      const responsePage = response.currentPage || 0;
      if (responsePage !== this.currentPage) {
        this.currentPage = responsePage;
      }
    } catch (error) {
      this.snackbarService.genericError('Failed to load loans');
      this.loans = [];
      this.totalItems = 0;
      this.totalPages = 0;
      this.currentPage = 0;
    } finally {
      this.loading = false;
    }
  }

  onSearch(): void {
    this.currentPage = 0;
    this.loadLoans();
  }

  onPageChange(event: TableLazyLoadEvent): void {
    if (this.loading) {
      return;
    }
    if (event.first !== undefined && event.rows !== undefined && event.rows !== null) {
      const newPage = Math.floor(event.first / this.pageSize);

      if (newPage !== this.currentPage) {
        this.currentPage = newPage;
        this.loadLoans();
      }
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

  async returnLoan(loanId: number): Promise<void> {
    try {
      await this.loanService.returnBook(loanId);
      this.snackbarService.success('Book returned successfully');
      await this.loadLoans();
    } catch (error) {
      this.snackbarService.genericError('Failed to return book');
    }
  }

  openDeleteModal(loanId: number): void {
    this.loanToDelete = loanId;
    this.showDeleteModal = true;
  }

  onDeleteConfirm(): void {
    if (this.loanToDelete !== null) {
      this.deleteLoan(this.loanToDelete);
    }
  }

  onDeleteCancel(): void {
    this.showDeleteModal = false;
    this.loanToDelete = null;
  }

  async deleteLoan(loanId: number): Promise<void> {
    this.deleteLoading = true;
    try {
      await this.loanService.deleteLoan(loanId);
      this.snackbarService.success('Loan deleted successfully');
      this.showDeleteModal = false;
      this.loanToDelete = null;
      await this.loadLoans();
    } catch (error) {
      this.snackbarService.genericError('Failed to delete loan');
    } finally {
      this.deleteLoading = false;
    }
  }
}
