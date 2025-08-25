import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, getLocaleDateFormat } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MainService } from '../../services/main.service';

@Component({
  selector: 'app-add',
  imports: [CommonModule, FormsModule],
  templateUrl: './add.component.html',
  styleUrl: './add.component.css'
})
export class AddComponent {
  
OrderID: string ='';
OrderProductID : string ='';
OrderQuantity: string ='';
OrderAmount: string ='';
OrderDeliveryDate: Date = new Date();
OrderCustomerName: string ='';
OrderCustomerAddress: string ='';
OrderCustomerMobileNo: string ='';
OrderCustomerEmailId: string ='';
orders: any[] = [];

  constructor(private main: MainService) {}

  ngOnInit(): void {
    this.OrderDeliveryDate = new Date();
  }

  onSubmit(): void {
    this.main.addNewOrder(this.OrderID, this.OrderProductID, parseInt(this.OrderQuantity), parseFloat(this.OrderAmount), 
    this.OrderDeliveryDate, this.OrderCustomerName, this.OrderCustomerMobileNo, this.OrderCustomerAddress, this.OrderCustomerEmailId).subscribe({
      next: data => {this.orders = data; this.OrderID='', this.OrderProductID='', this.OrderQuantity='', this.OrderAmount='', 
        this.OrderDeliveryDate=new Date(), this.OrderCustomerName='', this.OrderCustomerMobileNo='', this.OrderCustomerAddress='', 
        this.OrderCustomerEmailId=''},
      error: err => ''
    });
  }
}
