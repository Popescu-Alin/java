import { BookDTO } from './book-dto.model';

export interface BooksResponse {
  totalItems: number;
  books: BookDTO[];
  totalPages: number;
  currentPage: number;
}
