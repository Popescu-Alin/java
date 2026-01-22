export interface AuthResponse {
  success: boolean;
  token: string;
  email?: string;
  role?: string;
  userId?: number;
  notApproved?: boolean;
}
