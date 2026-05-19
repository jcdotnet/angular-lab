import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // TO-DO later: check token expiration
  if (authService.isAuthenticated) {
    return true; 
  } else {
    router.createUrlTree(['/login']);
    return false;
  }
};
