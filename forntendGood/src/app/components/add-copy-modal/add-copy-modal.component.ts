import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { AddCopyRequest, UpdateCopyRequest } from '../../models/add-copy-request.model';
import { BookCopy } from '../../models/book-copy.model';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-add-copy-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, InputTextModule],
  templateUrl: './add-copy-modal.component.html',
  styleUrl: './add-copy-modal.component.css',
})
export class AddCopyModalComponent implements OnChanges {
  @Input() visible: boolean = false;
  @Input() book: Book | null = null;
  @Input() copy: BookCopy | null = null;
  @Input() loading: boolean = false;

  @Output() add = new EventEmitter<AddCopyRequest>();
  @Output() update = new EventEmitter<UpdateCopyRequest>();
  @Output() cancel = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  newCopy: BookCopy = {
    barcode: '',
    available: true,
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      if (this.copy) {
        this.newCopy = {
          ...this.copy,
          available: true,
        };
      } else if (this.book) {
        this.newCopy = {
          book: this.book,
          barcode: '',
          available: true,
        };
      }
    }
    if (changes['visible'] && !this.visible) {
      this.newCopy = {
        barcode: '',
        available: true,
      };
    }
  }

  onSave(): void {
    if (this.newCopy.barcode?.trim() && this.book) {
      if (this.copy && this.copy.id) {
        const updateRequest: UpdateCopyRequest = {
          id: this.copy.id,
          barcode: this.newCopy.barcode,
        };
        this.update.emit(updateRequest);
      } else {
        const addRequest: AddCopyRequest = {
          bookId: this.book.bookID,
          barcode: this.newCopy.barcode,
        };
        this.add.emit(addRequest);
      }
    }
  }

  onAdd(): void {
    this.onSave();
  }

  onCancel(): void {
    this.cancel.emit();
    this.close();
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.newCopy = {
      barcode: '',
      available: true,
    };
  }
}
