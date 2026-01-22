import { Book } from './book.model';
import { Loan } from './loan.model';

export interface BookCopy {
  id?: number;
  book?: Book;
  barcode?: string;
  available?: boolean;
  loans?: Loan[];
}
