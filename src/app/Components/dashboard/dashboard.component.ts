import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})

export class DashboardComponent 
{
  constructor(private auth: AuthService, private router: Router) {}

  ViewAdvertisements() 
  {
    this.router.navigate(['viewAdvertisements'])
  }

  RegisterUser() 
  {
    this.router.navigate(['register'])
  }

  ApplyLoan() 
  {
    this.router.navigate(['applyLoan'])
  }

  Logout() 
  {
    this.auth.logout();
    this.router.navigate([''])
  }
}
