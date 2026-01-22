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
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-generic-confirmation-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, InputTextModule],
  templateUrl: './generic-confirmation-modal.component.html',
  styleUrl: './generic-confirmation-modal.component.css',
})
export class GenericConfirmationModalComponent implements OnInit, OnChanges {
  @Input() visible: boolean = false;
  @Input() title: string = 'Confirm';
  @Input() message: string = 'Are you sure?';
  @Input() textInputLabel: string = '';
  @Input() textInputPlaceholder: string = '';
  @Input() textInputValue: string = '';
  @Input() okButtonLabel: string = 'OK';
  @Input() cancelButtonLabel: string = 'Cancel';
  @Input() loading: boolean = false;
  @Input() showTextInput: boolean = false;

  @Output() ok = new EventEmitter<string>();
  @Output() cancel = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  inputValue: string = '';

  ngOnInit(): void {
    this.inputValue = this.textInputValue;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['textInputValue'] && this.textInputValue) {
      this.inputValue = this.textInputValue;
    }
    if (changes['visible'] && !this.visible) {
      this.inputValue = '';
    }
  }

  onOk(): void {
    this.ok.emit(this.showTextInput ? this.inputValue : '');
  }

  onCancel(): void {
    this.cancel.emit();
    this.close();
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.inputValue = '';
  }
}
