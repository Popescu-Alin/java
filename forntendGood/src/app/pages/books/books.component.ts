import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import {
  EditBookData,
  EditBookModalComponent,
} from '../../components/edit-book-modal/edit-book-modal.component';
import { BookDTO } from '../../models/book-dto.model';
import { BookSearchParams } from '../../models/book-search-params.model';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    TableModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    EditBookModalComponent,
  ],
  templateUrl: './books.component.html',
  styleUrl: './books.component.css',
})
export class BooksComponent implements OnInit {
  books: BookDTO[] = [];
  loading: boolean = false;
  totalItems: number = 0;
  totalPages: number = 0;
  currentPage: number = 0;
  pageSize: number = 10;

  searchParams: BookSearchParams = {
    page: 0,
    size: 10,
  };

  searchTitle: string = '';
  searchAuthor: string = '';
  searchPublisher: string = '';
  searchCollection: string = '';
  searchCategory: string = '';
  searchYear: number | null = null;

  currentBook?: BookDTO;
  isEditModoOpen: boolean = false;
  showAddBookModal: boolean = false;
  addBookLoading: boolean = false;

  expandedCategoryBookId: number | null = null;

  constructor(
    private bookService: BookService,
    private snackbarService: SnackbarService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  async loadBooks(): Promise<void> {
    this.loading = true;
    try {
      const params: BookSearchParams = {
        page: this.currentPage,
        size: this.pageSize,
      };

      if (this.searchTitle.trim()) {
        params.title = this.searchTitle.trim();
      }
      if (this.searchAuthor.trim()) {
        params.author = this.searchAuthor.trim();
      }
      if (this.searchPublisher.trim()) {
        params.publisher = this.searchPublisher.trim();
      }
      if (this.searchCollection.trim()) {
        params.collection = this.searchCollection.trim();
      }
      if (this.searchCategory.trim()) {
        params.category = this.searchCategory.trim();
      }
      if (this.searchYear) {
        params.year = this.searchYear;
      }

      const response = await this.bookService.getAllBooks(params);
      this.books = response.books || [];
      this.totalItems = response.totalItems || 0;
      this.totalPages = response.totalPages || 0;
      this.currentPage = response.currentPage || 0;
      this.loading = false;
    } catch (error) {
      this.snackbarService.genericError('Failed to load books');
      this.books = [];
      this.totalItems = 0;
      this.totalPages = 0;
      this.currentPage = 0;
      this.loading = false;
    }
  }

  onSearch(): void {
    this.currentPage = 0;
    this.loadBooks();
  }

  clearSearch(): void {
    this.searchTitle = '';
    this.searchAuthor = '';
    this.searchPublisher = '';
    this.searchCollection = '';
    this.searchCategory = '';
    this.searchYear = null;
    this.currentPage = 0;
    this.loadBooks();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.book-category-cell')) {
      this.expandedCategoryBookId = null;
    }
  }

  toggleBookCategories(bookId: number, event: Event): void {
    event.stopPropagation();
    if (this.expandedCategoryBookId === bookId) {
      this.expandedCategoryBookId = null;
    } else {
      this.expandedCategoryBookId = bookId;
    }
  }

  onPageChange(event: TableLazyLoadEvent): void {
    if (event.first !== undefined) {
      this.currentPage = Math.floor(event.first / this.pageSize);
      this.loadBooks();
    }
  }

  isAvailable(book: BookDTO): boolean {
    return book.availableExemplars > 0 || book.electronic;
  }

  isElectronic(book: BookDTO): boolean {
    return book.electronic === true;
  }

  isLoggedIn(): boolean {
    return !!this.authService.getToken();
  }

  isAdmin(): boolean {
    const currentUser = this.authService.getCurrentUser();
    return currentUser?.role === 'admin';
  }

  getAvailabilityLabel(book: BookDTO): string {
    if (book.electronic) {
      return 'Available';
    }
    if (book.availableExemplars > 0) {
      return `${book.availableExemplars} Available`;
    }
    return 'Unavailable';
  }

  async downloadBook(book: BookDTO): Promise<void> {
    try {
      const blob = await this.bookService.downloadBook(book.bookID);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${book.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      this.snackbarService.success('Book downloaded successfully');
    } catch (error) {
      this.snackbarService.genericError('Failed to download book');
    }
  }

  editBook(book: BookDTO): void {
    this.router.navigate(['/books', book.bookID]);
  }

  openAddBookModal(): void {
    this.showAddBookModal = true;
  }

  onAddBookCancel(): void {
    this.showAddBookModal = false;
  }

  async onAddBook(data: EditBookData): Promise<void> {
    this.addBookLoading = true;
    try {
      const newBook = await this.bookService.createBook(data.book);

      if (data.pdfFile && data.book.electronic) {
        await this.bookService.updateBookPdf(newBook.bookID, data.pdfFile);
      }

      this.snackbarService.success('Book added successfully');
      this.showAddBookModal = false;
      await this.loadBooks();
    } catch (error) {
      this.snackbarService.genericError('Failed to add book');
    } finally {
      this.addBookLoading = false;
    }
  }
}
