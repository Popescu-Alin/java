import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-edit-category-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, InputTextModule],
  templateUrl: './edit-category-modal.component.html',
  styleUrl: './edit-category-modal.component.css',
})
export class EditCategoryModalComponent implements OnChanges {
  @Input() visible: boolean = false;
  @Input() category: Category | null = null;
  @Input() loading: boolean = false;

  @Output() save = new EventEmitter<Category>();
  @Output() cancel = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  categoryName: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      if (this.category) {
        this.categoryName = this.category.name;
      } else {
        this.categoryName = '';
      }
    }
    if (changes['visible'] && !this.visible) {
      this.categoryName = '';
    }
  }

  onSave(): void {
    if (!this.categoryName.trim()) {
      return;
    }

    const categoryData: Category = {
      name: this.categoryName.trim(),
    };

    if (this.category?.categoryId) {
      categoryData.categoryId = this.category.categoryId;
    }

    this.save.emit(categoryData);
  }

  onCancel(): void {
    this.cancel.emit();
    this.close();
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.categoryName = '';
  }

  isFormValid(): boolean {
    return !!this.categoryName.trim();
  }

  get isEditMode(): boolean {
    return !!this.category;
  }
}

