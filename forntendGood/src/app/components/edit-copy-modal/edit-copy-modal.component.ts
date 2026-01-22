import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { BookCopy } from '../../models/book-copy.model';

@Component({
  selector: 'app-edit-copy-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    CheckboxModule,
  ],
  templateUrl: './edit-copy-modal.component.html',
  styleUrl: './edit-copy-modal.component.css',
})
export class EditCopyModalComponent implements OnChanges {
  @Input() visible: boolean = false;
  @Input() copy: BookCopy | null = null;
  @Input() loading: boolean = false;

  @Output() update = new EventEmitter<BookCopy>();
  @Output() cancel = new EventEmitter<void>();

  editCopyForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.editCopyForm = this.fb.group({
      barcode: ['', [Validators.required]],
      available: [false],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.visible && this.copy) {
      this.editCopyForm.patchValue({
        barcode: this.copy.barcode,
        available: this.copy.available ?? false,
      });
    }
  }

  onUpdate(): void {
    if (this.editCopyForm.valid) {
      const formValue = this.editCopyForm.value;
      const updatedCopy: BookCopy = {
        ...this.copy,
      };
      updatedCopy.barcode = formValue.barcode;
      updatedCopy.available = formValue.available;
      this.update.emit(updatedCopy);
    }
  }

  onCancel(): void {
    this.resetForm();
    this.cancel.emit();
  }

  close(): void {
    this.resetForm();
    this.cancel.emit();
  }

  private resetForm(): void {
    this.editCopyForm.reset({
      barcode: '',
      available: false,
    });
  }
}
