import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { catchError, map, of } from 'rxjs';
import { LoginModel } from './login.model';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');
  
  if (!token || !refreshToken) {
    return router.createUrlTree(['/login']);
  }

  return authService.generateNewToken().pipe(
    map((response: LoginModel) => {
      localStorage['token'] = response.token;
      localStorage['refreshToken'] = response.refreshToken;
      
      return true; // cities component
    }),
    catchError((error) => {
      authService.currentUserName.set(null);
      localStorage.clear();
      
      return of(router.createUrlTree(['/login']));
    })
  );

};
