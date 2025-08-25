import { HttpClient, HttpHeaders } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Injectable, EventEmitter } from '@angular/core';
import { Observable, BehaviorSubject, tap, switchMap, shareReplay } from 'rxjs';

interface JwtPayload {
  exp: number;
}

@Injectable({
  providedIn: 'root'
})

export class MainService {
  private readonly URL = 'https://localhost:7227/api';
  private ordersSubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);  
  public orders$: Observable<any[]> = this.ordersSubject.asObservable().pipe(
    shareReplay(1)
  );

  constructor(private http : HttpClient) { }

  login(userName: string, password: string): Observable<{ token: string }> {
    return this.http.post<{token: string}>(`${this.URL}/login/login`, {userName, password});
  }

  loginApp(userName: string, password: string): Observable<{ token: string }> {
    return this.http.post<{token: string}>(`https://localhost:7227/loginApp`, {userName, password}).pipe( tap (res => this.saveTokenToLocal(res.token)));
  }

  saveTokenToLocal(token: string): void {
    localStorage.setItem('BearerToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('BearerToken');
  }

  hasTokenExpired(token: string): boolean {    
    try {      
      const decodeToken = jwtDecode<JwtPayload>(token);      
      const getTime = Math.floor(Date.now()/1000);      
      return decodeToken.exp < getTime;
    }
    catch (ex) {
      return true;
    }
  }

  getProducts(): Observable<any[]> {
    const token = localStorage.getItem('BearerToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<any[]>(`${this.URL}/Product/GetAllProducts`, {headers});
  }

  getOrders(): Observable<any[]> {
    const token = localStorage.getItem('BearerToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<any[]>(`${this.URL}/Order/GetAllOrders?_=${new Date().getTime()}`, {headers}).pipe(
      tap(orders => { this.ordersSubject.next(orders) })
    );
  }

  addNewOrder(OrderID: string, OrderProductID: string, OrderQuantity: number,
    OrderAmount: number, OrderDeliveryDate: Date, OrderCustomerName: string, OrderCustomerMobileNo: string, OrderCustomerAddress: string, 
    OrderCustomerEmailId: string ): Observable<any>{
    const token = localStorage.getItem('BearerToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const body = {OrderID, OrderProductID, OrderQuantity, OrderAmount, OrderDeliveryDate, OrderCustomerName, 
      OrderCustomerAddress, OrderCustomerMobileNo, OrderCustomerEmailId};    
    return this.http.post<any>(`${this.URL}/Order/AddNewOrder`, body, {headers});
  }

  updateProductPrice(ProductID: string, ProductPrice: number): Observable<any>{
    const token = localStorage.getItem('BearerToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const body = {ProductID, ProductPrice};
    return this.http.post<any>(`${this.URL}/Product/UpdateProductPrice`, body, {headers});
  }

  updateOrderQuantity(OrderID: string, OrderQuantity: number): Observable<any>{
    const token = localStorage.getItem('BearerToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const body = {OrderID, OrderQuantity};    
    return this.http.post<any>(`${this.URL}/Order/UpdateOrderQuantity`, body, {headers}).pipe(switchMap( () =>
      this.getOrders()));
  }
}
