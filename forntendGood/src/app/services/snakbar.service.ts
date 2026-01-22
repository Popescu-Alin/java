import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  constructor(private snackBar: MatSnackBar) {}

  genericError(message: string = 'An error occurred. Please try again.'): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000
    });
  }

  success(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000
    });
  }
}
