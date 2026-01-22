import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApproveUserResponse } from '../models/approve-user-response.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = `${environment.apiBaseUrl}`;

  constructor(private http: HttpClient) {}

  async getAllUsers(): Promise<User[]> {
    return await firstValueFrom(this.http.get<User[]>(`${this.apiUrl}/api/admin/users/getAll`));
  }

  async getUserById(id: number): Promise<User> {
    return await firstValueFrom(this.http.get<User>(`${this.apiUrl}/api/admin/users/${id}`));
  }

  async getCurrentUser(): Promise<User> {
    return await firstValueFrom(this.http.get<User>(`${this.apiUrl}/api/users/me`));
  }

  async createUser(user: User): Promise<User> {
    return await firstValueFrom(this.http.post<User>(this.apiUrl, user));
  }

  async updateUser(userId: number, user: User): Promise<User> {
    return await firstValueFrom(this.http.put<User>(`${this.apiUrl}/${userId}`, user));
  }

  async deleteUser(userId: number): Promise<void> {
    return await firstValueFrom(
      this.http.delete<void>(`${this.apiUrl}/api/admin/users/delete/${userId}`)
    );
  }

  async approveUser(userId: number): Promise<ApproveUserResponse> {
    return await firstValueFrom(
      this.http.put<ApproveUserResponse>(`${this.apiUrl}/api/admin/users/${userId}/approve`, {})
    );
  }

  async getUserIdentityCard(userId: number): Promise<string> {
    return await firstValueFrom(
      this.http.get(`${this.apiUrl}/api/admin/users/get-identity-card/${userId}`, {
        responseType: 'text',
      }) as any
    );
  }

  async getActiveUsers(): Promise<User[]> {
    return await firstValueFrom(
      this.http.get<User[]>(`${this.apiUrl}/api/admin/users/get-all-active`)
    );
  }
}
