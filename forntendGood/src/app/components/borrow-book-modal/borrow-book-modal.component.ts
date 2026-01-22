import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { AddLoanRequest } from '../../models/add-loan-request.model';
import { BookCopy } from '../../models/book-copy.model';
import { Book } from '../../models/book.model';
import { User } from '../../models/user.model';
import { LoanService } from '../../services/loan.service';
import { UserService } from '../../services/user.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-borrow-book-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
  ],
  templateUrl: './borrow-book-modal.component.html',
  styleUrl: './borrow-book-modal.component.css',
})
export class BorrowBookModalComponent implements OnInit, OnChanges {
  @Input() visible: boolean = false;
  @Input() book: Book | null = null;

  @Output() borrow = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  activeUsers: User[] = [];
  availableCopies: BookCopy[] = [];
  selectedUser: User | null = null;
  selectedCopy: BookCopy | null = null;
  dueDate: string | null = null;
  penalty: number | null = null;
  loadingUsers: boolean = false;
  loadingCopies: boolean = false;
  loading: boolean = false;

  constructor(private userService: UserService, private loanService: LoanService, private snackbarService: SnackbarService) {}

  ngOnInit(): void {
    if (this.visible) {
      this.loadData();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      this.loadData();
    }
    if (changes['visible'] && !this.visible) {
      this.resetForm();
    }
  }

  async loadData(): Promise<void> {
    this.loadingUsers = true;
    this.loadingCopies = true;

    try {
      this.activeUsers = await this.userService.getActiveUsers();
    } catch (error) {
      this.activeUsers = [];
    } finally {
      this.loadingUsers = false;
    }

    if (this.book?.copies) {
      this.availableCopies = this.book.copies.filter((copy) => copy.available);
    } else {
      this.availableCopies = [];
    }
    this.loadingCopies = false;
  }

  resetForm(): void {
    this.selectedUser = null;
    this.selectedCopy = null;
    this.dueDate = null;
    this.penalty = null;
  }

  async onBorrow(): Promise<void> {
    if (!this.selectedUser || !this.selectedCopy || !this.selectedCopy.id || !this.dueDate) {
      return;
    }
    this.loading = true;
    try {
      const request: AddLoanRequest = {
        bookCopyId: this.selectedCopy.id,
        userId: this.selectedUser.id!,
        dueDate: this.dueDate ? new Date(this.dueDate) : undefined,
        penalty: this.penalty ?? undefined,
      };

      await this.loanService.borrowBook(request);
      this.snackbarService.success('Book borrowed successfully');
      this.borrow.emit();
    } catch (error) {
      this.snackbarService.genericError('Failed to borrow book');
    } finally {
      this.loading = false;
    }
  }

  onCancel(): void {
    this.cancel.emit();
    this.close();
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.resetForm();
  }

  isFormValid(): boolean {
    return !!this.selectedUser && !!this.selectedCopy && !!this.dueDate;
  }

  getTodayDateString(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
