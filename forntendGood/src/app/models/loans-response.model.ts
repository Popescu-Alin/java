import { LoanDTO } from './loan-dto.model';

export interface LoansResponse {
  totalItems: number;
  loans: LoanDTO[];
  totalPages: number;
  currentPage: number;
}
