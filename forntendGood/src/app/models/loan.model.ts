import { BookCopy } from './book-copy.model';
import { User } from './user.model';

export interface Loan {
  id?: number;
  bookCopy?: BookCopy;
  user?: User;
  loanDate?: Date | string;
  dueDate?: Date | string;
  returnedDate?: Date | string;
  penaltyPerDay?: number;
}
