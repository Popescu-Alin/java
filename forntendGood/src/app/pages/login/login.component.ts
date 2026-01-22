import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { LoginRequest } from '../../models/login-request.model';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snakbar.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackbarService: SnackbarService,
    public router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }


  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      Object.keys(this.loginForm.controls).forEach((key) => {
        this.loginForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    const formValue = this.loginForm.value;
    const loginRequest: LoginRequest = {
      email: formValue.email,
      password: formValue.password,
    };

    try {
      const response = await this.authService.login(loginRequest);
      this.isSubmitting = false;

      if (response.success && response.token) {
        this.authService.setToken(response.token);

        if (response.email && response.role) {
          this.authService.setCurrentUserFromAuth(response.email, response.role, response.userId);
        }

        this.router.navigate(['/books']);
      } else if (response.success && response.notApproved) {
        this.snackbarService.genericError(
          'Account not activated by admin, you will receive an email after the account is approved'
        );
        return;
      } else {
        this.snackbarService.genericError('Login failed. Please check your credentials.');
      }
    } catch (error: any) {
      this.isSubmitting = false;
      this.snackbarService.genericError('Something went wrong.');
    }
  }
}
