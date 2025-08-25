import { CanActivateFn } from '@angular/router';
import { inject, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { MainService } from './main.service';

export const MainGuard: CanActivateFn = (route, state) => {  
  const token = localStorage.getItem('BearerToken');
  const main = inject(MainService);
  const router = inject(Router);
  
  if(!token) {
    return false;
  }

  if(main.hasTokenExpired(token)) {
    const a = main.hasTokenExpired(token);   
    router.navigate(['/login']);
    return false;    
  }

  return true;
};
