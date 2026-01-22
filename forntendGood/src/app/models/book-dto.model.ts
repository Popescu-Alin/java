import { Category } from './category.model';

export interface BookDTO {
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
  categories: Category[];
  totalExemplars: number;
  availableExemplars: number;
}
