import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { EditCategoryModalComponent } from '../../components/edit-category-modal/edit-category-modal.component';
import { GenericConfirmationModalComponent } from '../../components/generic-confirmation-modal/generic-confirmation-modal.component';
import { Category } from '../../models/category.model';
import { AuthService } from '../../services/auth.service';
import { CategoryService } from '../../services/category.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    GenericConfirmationModalComponent,
    EditCategoryModalComponent,
  ],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  loading: boolean = false;
  searchTerm: string = '';

  showCategoryModal: boolean = false;
  showDeleteModal: boolean = false;
  categoryModalLoading: boolean = false;
  deleteLoading: boolean = false;

  selectedCategory: Category | null = null;

  constructor(
    private categoryService: CategoryService,
    private snackbarService: SnackbarService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  async loadCategories(): Promise<void> {
    this.loading = true;
    try {
      this.categories = await this.categoryService.getAllCategories();
    } catch (error) {
      this.snackbarService.genericError('Failed to load categories');
      this.categories = [];
    } finally {
      this.loading = false;
    }
  }

  get filteredCategories(): Category[] {
    if (!this.searchTerm.trim()) {
      return this.categories;
    }
    const term = this.searchTerm.toLowerCase().trim();
    return this.categories.filter((category) => category.name.toLowerCase().includes(term));
  }

  openAddModal(): void {
    this.selectedCategory = null;
    this.showCategoryModal = true;
  }

  openEditModal(category: Category): void {
    this.selectedCategory = category;
    this.showCategoryModal = true;
  }

  closeCategoryModal(): void {
    this.showCategoryModal = false;
    this.selectedCategory = null;
  }

  async onSaveCategory(category: Category): Promise<void> {
    this.categoryModalLoading = true;
    try {
      if (category.categoryId) {
        await this.categoryService.updateCategory(category.categoryId, category);
        this.snackbarService.success('Category updated successfully');
      } else {
        await this.categoryService.createCategory(category);
        this.snackbarService.success('Category added successfully');
      }
      this.closeCategoryModal();
      await this.loadCategories();
    } catch (error) {
      this.snackbarService.genericError(
        category.categoryId ? 'Failed to update category' : 'Failed to add category'
      );
    } finally {
      this.categoryModalLoading = false;
    }
  }

  openDeleteModal(category: Category): void {
    this.selectedCategory = category;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.selectedCategory = null;
  }

  async deleteCategory(): Promise<void> {
    if (!this.selectedCategory || !this.selectedCategory.categoryId) {
      return;
    }

    this.deleteLoading = true;
    try {
      await this.categoryService.deleteCategory(this.selectedCategory.categoryId);
      this.snackbarService.success('Category deleted successfully');
      this.closeDeleteModal();
      await this.loadCategories();
    } catch (error) {
      this.snackbarService.genericError('Failed to delete category');
    } finally {
      this.deleteLoading = false;
    }
  }

  getDeleteMessage(): string {
    return `Are you sure you want to delete the category "${this.selectedCategory?.name}"?`;
  }
}
