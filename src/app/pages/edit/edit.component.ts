import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MainService } from '../../services/main.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})

export class EditComponent implements OnInit {
  OrderID: string = '';  
  OrderQuantity: string = '';
  orders: any[] = [];
  private orderSubscription: Subscription = new Subscription();

  constructor(private main: MainService, private router: Router) {}

  ngOnInit(): void {
    this.main.getOrders().subscribe({
      next: data => this.orders = data,
      error: error => ''
    });

    this.main.orders$.subscribe( data => {      
      this.orders = data;
    });
  }

  onSubmit(): void {  
    this.main.updateOrderQuantity(this.OrderID, parseInt(this.OrderQuantity)).subscribe({      
      next: (data) => { /*alert("Data updated successfully");*/ this.OrderID='', this.OrderQuantity=''},
      error: error => alert("Not updated successfully.")
    });
  }
}
