import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.css',
})
export class CreateAccountComponent implements OnInit {
  createAccountForm: FormGroup;
  isSubmitting: boolean = false;
  selectedIdentityCard: File | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackbarService: SnackbarService,
    public router: Router
  ) {
    this.createAccountForm = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        fullName: ['', [Validators.required]],
        username: ['', [Validators.required]],
        phoneNumber: ['', [Validators.required]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]],
        identityCard: [null, [Validators.required]],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  ngOnInit(): void {}

  passwordMatchValidator(formGroup: FormGroup) {
    const password = formGroup.get('password');
    const confirmPassword = formGroup.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      if (confirmPassword && confirmPassword.hasError('passwordMismatch')) {
        confirmPassword.setErrors(null);
      }
      return null;
    }
  }

  onIdentityCardSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type.startsWith('image/')) {
        this.selectedIdentityCard = file;
        this.createAccountForm.patchValue({ identityCard: file });
        this.createAccountForm.get('identityCard')?.updateValueAndValidity();
      } else {
        this.snackbarService.genericError('Please select an image file');
        input.value = '';
        this.selectedIdentityCard = null;
      }
    }
  }

  async onSubmit(): Promise<void> {
    if (this.createAccountForm.invalid) {
      Object.keys(this.createAccountForm.controls).forEach((key) => {
        this.createAccountForm.get(key)?.markAsTouched();
      });
      return;
    }

    if (!this.selectedIdentityCard) {
      this.snackbarService.genericError('Please upload an identity card image');
      return;
    }

    this.isSubmitting = true;

    try {
      const formValue = this.createAccountForm.value;
      const formData = new FormData();

      formData.append('email', formValue.email);
      formData.append('fullName', formValue.fullName);
      formData.append('username', formValue.username);
      formData.append('phoneNumber', formValue.phoneNumber);
      formData.append('password', formValue.password);
      formData.append('identityCard', this.selectedIdentityCard);

      const response = await this.authService.register(formData);
      this.isSubmitting = false;

      if (response.success) {
        this.snackbarService.success('Account created successfully! Please wait for approval.');
        this.router.navigate(['/login']);
      } else if (response.emailAlreadyExist) {
        this.snackbarService.genericError('Email already exists. Please use a different email.');
      } else {
        this.snackbarService.genericError('Failed to create account. Please try again.');
      }
    } catch (error: any) {
      this.isSubmitting = false;
      this.snackbarService.genericError('Something went wrong.');
    }
  }
}
