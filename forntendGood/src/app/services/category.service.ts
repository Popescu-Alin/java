import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private apiUrl = `${environment.apiBaseUrl}/api/categories`;

  constructor(private http: HttpClient) {}

  async getAllCategories(): Promise<Category[]> {
    return await firstValueFrom(this.http.get<Category[]>(`${this.apiUrl}/getAll`));
  }

  async createCategory(category: Category): Promise<Category> {
    return await firstValueFrom(this.http.post<Category>(this.apiUrl, category));
  }

  async updateCategory(categoryId: number, category: Category): Promise<Category> {
    return await firstValueFrom(this.http.put<Category>(`${this.apiUrl}/${categoryId}`, category));
  }

  async deleteCategory(categoryId: number): Promise<void> {
    return await firstValueFrom(this.http.delete<void>(`${this.apiUrl}/${categoryId}`));
  }
}
