export interface AddLoanRequest {
  bookCopyId: number;
  userId: number;
  dueDate?: Date | string;
  penalty?: number;
}
