import { BookCopy } from './book-copy.model';
import { Category } from './category.model';

export interface Book {
  bookID: number;
  title: string;
  author: string;
  publisher: string;
  collection: string;
  edition?: string;
  isbn: string;
  translator?: string;
  format?: string;
  coverType?: string;
  pages?: number;
  year: number;
  electronic: boolean;
  copies?: BookCopy[];
  categories: Category[];
}
