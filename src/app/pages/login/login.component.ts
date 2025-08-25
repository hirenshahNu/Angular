import { Component } from '@angular/core';
import { MainService } from '../../services/main.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  UserName = '';
  Password= '';
  unauthorized = '';

  constructor(private main: MainService, private route: Router, private http: HttpClient) {}

  login() {
    this.main.loginApp(this.UserName, this.Password).subscribe(() => {
      const token = localStorage.getItem('BearerToken');
      const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
      this.http.get<{message: string}>(`https://localhost:7227/validateToken`, {headers}).subscribe({
      next: res => {        
        if (res.message === "success"){         
          this.route.navigate(['/view']);
        }
      },
      error: () => {
        this.unauthorized = 'Access denied!';        
      }
    })
    })
  }

}
