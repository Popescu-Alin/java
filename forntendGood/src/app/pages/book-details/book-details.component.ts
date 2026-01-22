import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { AddCopyModalComponent } from '../../components/add-copy-modal/add-copy-modal.component';
import { BorrowBookModalComponent } from '../../components/borrow-book-modal/borrow-book-modal.component';
import {
  EditBookData,
  EditBookModalComponent,
} from '../../components/edit-book-modal/edit-book-modal.component';
import { GenericConfirmationModalComponent } from '../../components/generic-confirmation-modal/generic-confirmation-modal.component';
import { AddCopyRequest, UpdateCopyRequest } from '../../models/add-copy-request.model';
import { BookCopy } from '../../models/book-copy.model';
import { Book } from '../../models/book.model';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';
import { LoanService } from '../../services/loan.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    TableModule,
    ButtonModule,
    DialogModule,
    GenericConfirmationModalComponent,
    AddCopyModalComponent,
    EditBookModalComponent,
    BorrowBookModalComponent,
  ],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.css',
})
export class BookDetailsComponent implements OnInit {
  book: Book | null = null;
  loading: boolean = false;
  copiesLoading: boolean = false;

  showCopyModal: boolean = false;
  showDeleteCopyModal: boolean = false;
  showDeleteBookModal: boolean = false;
  showEditBookModal: boolean = false;
  showBorrowBookModal: boolean = false;
  copyModalLoading: boolean = false;

  selectedCopy: BookCopy | null = null;
  deleteCopyLoading: boolean = false;
  deleteBookLoading: boolean = false;
  editBookLoading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private authService: AuthService,
    private snackbarService: SnackbarService,
    private loanService: LoanService
  ) {}

  ngOnInit(): void {
    const bookId = this.route.snapshot.paramMap.get('id');
    if (bookId) {
      this.loadBook(parseInt(bookId, 10));
    }
  }

  async loadBook(id: number): Promise<void> {
    this.loading = true;
    try {
      this.book = await this.bookService.getBookById(id);
    } catch (error) {
      this.snackbarService.genericError('Failed to load book details');
      this.router.navigate(['/books']);
    } finally {
      this.loading = false;
    }
  }

  get copies(): BookCopy[] {
    return this.book?.copies || [];
  }

  getTotalCopies(): number {
    return this.book?.copies?.length || 0;
  }

  getAvailableCopies(): number {
    return this.book?.copies?.filter((c) => c.available).length || 0;
  }

  openAddCopyModal(): void {
    this.selectedCopy = null;
    this.showCopyModal = true;
  }

  openEditCopyModal(copy: BookCopy): void {
    this.selectedCopy = copy;
    this.showCopyModal = true;
  }

  openDeleteCopyModal(copy: BookCopy): void {
    this.selectedCopy = copy;
    this.showDeleteCopyModal = true;
  }

  openDeleteBookModal(): void {
    this.showDeleteBookModal = true;
  }

  async onSaveCopy(request: AddCopyRequest | UpdateCopyRequest): Promise<void> {
    if (!this.book) return;

    this.copyModalLoading = true;
    try {
      if ('id' in request) {
        await this.bookService.updateCopy(request);
        this.snackbarService.success('Copy updated successfully');
      } else {
        await this.bookService.addCopy(request);
        this.snackbarService.success('Copy added successfully');
      }
      this.showCopyModal = false;
      this.selectedCopy = null;
      await this.loadBook(this.book.bookID);
    } catch (error) {
      this.snackbarService.genericError(
        'id' in request ? 'Failed to update copy' : 'Failed to add copy'
      );
    } finally {
      this.copyModalLoading = false;
    }
  }

  onCopyModalCancel(): void {
    this.showCopyModal = false;
    this.selectedCopy = null;
  }

  async deleteCopy(): Promise<void> {
    if (!this.selectedCopy || !this.book) return;

    this.deleteCopyLoading = true;
    try {
      await this.bookService.deleteCopy(this.selectedCopy.id!);
      this.snackbarService.success('Copy deleted successfully');
      this.showDeleteCopyModal = false;
      this.selectedCopy = null;
      await this.loadBook(this.book.bookID);
    } catch (error) {
      this.snackbarService.genericError('Failed to delete copy');
    } finally {
      this.deleteCopyLoading = false;
    }
  }

  async deleteBook(): Promise<void> {
    if (!this.book) return;

    this.deleteBookLoading = true;
    try {
      await this.bookService.deleteBook(this.book.bookID);
      this.snackbarService.success('Book deleted successfully');
      this.showDeleteBookModal = false;
      this.router.navigate(['/books']);
    } catch (error) {
      this.snackbarService.genericError('Failed to delete book');
    } finally {
      this.deleteBookLoading = false;
    }
  }

  onDeleteCopyCancel(): void {
    this.selectedCopy = null;
  }

  onDeleteBookCancel(): void {}

  getDeleteBookMessage(): string {
    return `Are you sure you want to delete the book "${this.book?.title}"?`;
  }

  goBack(): void {
    this.router.navigate(['/books']);
  }

  openEditBookModal(): void {
    this.showEditBookModal = true;
  }

  async onUpdateBook(data: EditBookData): Promise<void> {
    if (!this.book) return;

    this.editBookLoading = true;
    try {
      await this.bookService.updateBook(this.book.bookID, data.book);

      if (data.pdfFile && data.book.electronic) {
        await this.bookService.updateBookPdf(this.book.bookID, data.pdfFile);
      }

      this.snackbarService.success('Book updated successfully');
      this.showEditBookModal = false;
      await this.loadBook(this.book.bookID);
    } catch (error) {
      this.snackbarService.genericError('Failed to update book');
    } finally {
      this.editBookLoading = false;
    }
  }

  onEditBookCancel(): void {
    this.showEditBookModal = false;
  }

  async downloadBook(): Promise<void> {
    if (!this.book) return;

    try {
      const blob = await this.bookService.downloadBook(this.book.bookID);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${this.book.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      this.snackbarService.success('Book downloaded successfully');
    } catch (error) {
      this.snackbarService.genericError('Failed to download book');
    }
  }

  openBorrowBookModal(): void {
    this.showBorrowBookModal = true;
  }

  async onBorrowBook(): Promise<void> {
    if (!this.book) return;

    this.showBorrowBookModal = false;
    await this.loadBook(this.book.bookID);
  }

  onBorrowBookCancel(): void {
    this.showBorrowBookModal = false;
  }

  hasAvailableCopies(): boolean {
    return this.getAvailableCopies() > 0;
  }
}
