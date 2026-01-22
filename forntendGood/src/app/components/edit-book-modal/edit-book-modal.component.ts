import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { Book } from '../../models/book.model';
import { Category } from '../../models/category.model';
import { CategoryService } from '../../services/category.service';
import { SnackbarService } from '../../services/snakbar.service';

export interface EditBookData {
  book: Book;
  pdfFile: File | null;
}

@Component({
  selector: 'app-edit-book-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    CheckboxModule,
    MultiSelectModule,
  ],
  templateUrl: './edit-book-modal.component.html',
  styleUrl: './edit-book-modal.component.css',
})
export class EditBookModalComponent implements OnInit, OnChanges {
  @Input() visible: boolean = false;
  @Input() book: Book | null = null;
  @Input() loading: boolean = false;

  @Output() update = new EventEmitter<EditBookData>();
  @Output() cancel = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  editBookData: Book | null = null;
  selectedPdfFile: File | null = null;
  allCategories: Category[] = [];
  loadingCategories: boolean = false;

  constructor(private categoryService: CategoryService, private snackbarService: SnackbarService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      if (this.book) {
        this.editBookData = { ...this.book };
      } else {
        this.editBookData = {
          bookID: 0,
          title: '',
          author: '',
          publisher: '',
          collection: '',
          isbn: '',
          year: new Date().getFullYear(),
          electronic: false,
          categories: [],
        };
      }
      this.selectedPdfFile = null;
      this.loadCategories();
    }
    if (changes['visible'] && !this.visible) {
      this.editBookData = null;
      this.selectedPdfFile = null;
    }
  }

  async loadCategories(): Promise<void> {
    if (this.allCategories.length > 0) return;

    this.loadingCategories = true;
    try {
      this.allCategories = await this.categoryService.getAllCategories();
    } catch (error) {
      this.snackbarService.genericError('Failed to load categories');
    } finally {
      this.loadingCategories = false;
    }
  }

  onPdfFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type === 'application/pdf') {
        this.selectedPdfFile = file;
      } else {
        this.snackbarService.genericError('Please select a PDF file');
        input.value = '';
      }
    }
  }

  onUpdate(): void {
    if (!this.editBookData) return;

    this.update.emit({
      book: this.editBookData,
      pdfFile: this.selectedPdfFile,
    });
  }

  onCancel(): void {
    this.cancel.emit();
    this.close();
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.editBookData = null;
    this.selectedPdfFile = null;
  }

  isFormValid(): boolean {
    return !!(
      this.editBookData?.title &&
      this.editBookData?.author &&
      this.editBookData?.publisher &&
      this.editBookData?.collection &&
      this.editBookData?.isbn &&
      this.editBookData?.edition &&
      this.editBookData?.translator &&
      this.editBookData?.format &&
      this.editBookData?.coverType &&
      this.editBookData?.pages &&
      this.editBookData?.year &&
      this.editBookData?.categories.length > 0
    );
  }
}
