import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { AddCopyRequest, UpdateCopyRequest } from '../models/add-copy-request.model';
import { BookCopy } from '../models/book-copy.model';
import { BookSearchParams } from '../models/book-search-params.model';
import { Book } from '../models/book.model';
import { BooksResponse } from '../models/books-response.model';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private apiUrl = `${environment.apiBaseUrl}/api/books`;
  private bookCopiesUrl = `${environment.apiBaseUrl}/api/book-copies`;

  constructor(private http: HttpClient) {}

  async getAllBooks(searchParams?: BookSearchParams): Promise<BooksResponse> {
    let params = new HttpParams();

    if (searchParams) {
      if (searchParams.title) {
        params = params.set('title', searchParams.title);
      }
      if (searchParams.author) {
        params = params.set('author', searchParams.author);
      }
      if (searchParams.publisher) {
        params = params.set('publisher', searchParams.publisher);
      }
      if (searchParams.collection) {
        params = params.set('collection', searchParams.collection);
      }
      if (searchParams.category) {
        params = params.set('category', searchParams.category);
      }
      if (searchParams.year) {
        params = params.set('year', searchParams.year.toString());
      }
      if (searchParams.page !== undefined) {
        params = params.set('page', searchParams.page.toString());
      }
      if (searchParams.size !== undefined) {
        params = params.set('size', searchParams.size.toString());
      }
    }

    return await firstValueFrom(this.http.get<BooksResponse>(`${this.apiUrl}/getAll`, { params }));
  }

  async getBookById(id: number): Promise<Book> {
    return await firstValueFrom(this.http.get<Book>(`${this.apiUrl}/${id}`));
  }

  async addCopy(request: AddCopyRequest): Promise<BookCopy> {
    return await firstValueFrom(this.http.post<BookCopy>(`${this.bookCopiesUrl}`, request));
  }

  async downloadBook(id: number): Promise<Blob> {
    return await firstValueFrom(
      this.http.get(`${this.apiUrl}/${id}/pdf`, { responseType: 'blob' })
    );
  }

  async updateCopy(request: UpdateCopyRequest): Promise<BookCopy> {
    return await firstValueFrom(
      this.http.put<BookCopy>(`${this.bookCopiesUrl}`, request)
    );
  }

  async deleteCopy(copyId: number): Promise<void> {
    return await firstValueFrom(this.http.delete<void>(`${this.bookCopiesUrl}/${copyId}`));
  }

  async deleteBook(bookId: number): Promise<void> {
    return await firstValueFrom(this.http.delete<void>(`${this.apiUrl}/${bookId}`));
  }

  async updateBook(bookId: number, book: Book): Promise<Book> {
    return await firstValueFrom(this.http.put<Book>(`${this.apiUrl}/${bookId}`, book));
  }

  async updateBookPdf(bookId: number, file: File): Promise<void> {
    const formData = new FormData();
    formData.append('file', file);
    return await firstValueFrom(this.http.put<void>(`${this.apiUrl}/${bookId}/pdf`, formData));
  }

  async createBook(book: Book): Promise<Book> {
    return await firstValueFrom(this.http.post<Book>(this.apiUrl, book));
  }
}
