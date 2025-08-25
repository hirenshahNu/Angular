import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MainService } from '../../services/main.service';
import { Subject, takeUntil, Subscription, Observable } from 'rxjs';

@Component({
  selector: 'app-view',
  imports: [CommonModule],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent implements OnInit {
  products: any[] = [];
  orders: any[] = [];
  private orderSubscription: Subscription = new Subscription();  

  constructor(private main: MainService) {}

  ngOnInit(): void {    
    this.main.getOrders().subscribe(data => this.orders = data);

    this.orderSubscription = this.main.orders$.subscribe( data => {
      this.main.getOrders().subscribe(data => this.orders = data);
    });

    this.main.getProducts().subscribe({
      next: data => this.products = data,
      error: error => ''
    });
  }

  ngOnDestroy(): void {
    this.orderSubscription.unsubscribe();
  }
}
