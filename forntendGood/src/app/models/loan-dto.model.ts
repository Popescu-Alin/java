export interface LoanDTO {
  id?: number;
  bookName?: string;
  userFullName?: string;
  loanDate?: Date | string;
  dueDate?: Date | string;
  returnedDate?: Date | string;
  penaltyPerDay?: number;
}

