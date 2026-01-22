import { Loan } from './loan.model';

export interface User {
  id?: number;
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  active: boolean;
  registerDate?: Date | string;
  role: string;
  loans?: Loan[];
}

