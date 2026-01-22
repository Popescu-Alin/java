import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const AdminGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAdmin = authService.getCurrentUser()?.role === "admin";

  if (!isAdmin) {
    router.navigate(['/books']);
    return false;
  }

  return true;
};
