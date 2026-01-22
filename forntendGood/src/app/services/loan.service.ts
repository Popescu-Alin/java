import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { AddLoanRequest } from '../models/add-loan-request.model';
import { LoanDTO } from '../models/loan-dto.model';
import { LoanSearchParams } from '../models/loan-search-params.model';
import { Loan } from '../models/loan.model';
import { LoansResponse } from '../models/loans-response.model';

@Injectable({
  providedIn: 'root',
})
export class LoanService {
  private apiUrl = `${environment.apiBaseUrl}/api/loans`;

  constructor(private http: HttpClient) {}

  async getAllLoans(searchParams?: LoanSearchParams): Promise<LoansResponse> {
    let params = new HttpParams();

    if (searchParams) {
      if (searchParams.bookName) {
        params = params.set('bookName', searchParams.bookName);
      }
      if (searchParams.userFullName) {
        params = params.set('userFullName', searchParams.userFullName);
      }
      if (searchParams.isPastDue !== undefined) {
        params = params.set('isPastDue', searchParams.isPastDue.toString());
      }
      if (searchParams.page !== undefined) {
        params = params.set('page', searchParams.page.toString());
      }
      if (searchParams.size !== undefined) {
        params = params.set('size', searchParams.size.toString());
      }
    }

    return await firstValueFrom(this.http.get<LoansResponse>(`${this.apiUrl}/getAll`, { params }));
  }

  async borrowBook(request: AddLoanRequest): Promise<Loan> {
    return await firstValueFrom(this.http.post<Loan>(`${this.apiUrl}/borrow`, request));
  }

  async getLoansByUserId(userId: number): Promise<LoanDTO[]> {
    return await firstValueFrom(this.http.get<LoanDTO[]>(`${this.apiUrl}/get/${userId}`));
  }

  async returnBook(loanId: number): Promise<boolean> {
    return await firstValueFrom(this.http.post<boolean>(`${this.apiUrl}/return/${loanId}`, {}));
  }

  async deleteLoan(loanId: number): Promise<void> {
    return await firstValueFrom(this.http.delete<void>(`${this.apiUrl}/delete/${loanId}`));
  }
}
