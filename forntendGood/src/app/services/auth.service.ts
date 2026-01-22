import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse } from '../models/auth-response.model';
import { LoginRequest } from '../models/login-request.model';
import { RegisterResponse } from '../models/register-response.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiBaseUrl}/api/auth`;

  constructor(private router: Router, private http: HttpClient) {}

  async login(loginRequest: LoginRequest): Promise<AuthResponse> {
    return await firstValueFrom(this.http.post<AuthResponse>(`${this.apiUrl}/login`, loginRequest));
  }

  async register(formData: FormData): Promise<RegisterResponse> {
    return await firstValueFrom(
      this.http.post<RegisterResponse>(`${this.apiUrl}/register`, formData)
    );
  }

  async getCurrentUserFromApi(): Promise<User> {
    return await firstValueFrom(this.http.get<User>(`${this.apiUrl}/me`));
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | undefined {
    return localStorage.getItem('token') ?? undefined;
  }

  removeToken(): void {
    localStorage.removeItem('token');
  }

  removeCurrentUser(): void {
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | undefined {
    return localStorage.getItem('currentUser')
      ? JSON.parse(localStorage.getItem('currentUser')!)
      : undefined;
  }

  setCurrentUser(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  setCurrentUserFromAuth(email: string, role: string, userId?: number): void {
    const user: User = {
      id: userId,
      email: email,
      role: role,
      username: '',
      fullName: '',
      phoneNumber: '',
      active: true,
    };
    this.setCurrentUser(user);
  }

  checkAuth(): Observable<boolean> {
    const token = this.getToken();
    if (!token) {
      return of(false);
    }
    return this.http.get<boolean>(`${this.apiUrl}/checkAuth`);
  }

  logout(): void {
    this.removeToken();
    this.removeCurrentUser();
    this.router.navigate(['/books']);
  }
}
