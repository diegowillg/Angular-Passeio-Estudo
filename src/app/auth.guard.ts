import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthgoogleService } from './authgoogle.service';
import { Profile } from './landingpage/profile.model';

export const authGuard: CanActivateFn = (route, state) => {
  const loginService = inject(AuthgoogleService);
  const router = inject(Router);

  const loggedProfile: Profile | null = loginService.getLoggedProfile();

  if (loggedProfile) {
    return true;
  }

  return router.createUrlTree(['/']);
};