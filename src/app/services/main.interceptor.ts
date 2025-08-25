import { Injectable } from '@angular/core';
import { HttpInterceptorFn} from '@angular/common/http';

export const MainInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('BearerToken');

  if (token) {
    const request = req.clone({
      setHeaders: {
        Authorization: 'Bearer ${token}'
      }
    });
    //return next(request);
  }

  return next(req);
};