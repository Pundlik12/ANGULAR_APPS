import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdvertisementService } from '../../Services/advertisement.service';

@Component({
  selector: 'app-landing-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css'
})

export class LandingPageComponent 
{
  ads : any = [];

  constructor(private router: Router,private advertisementservice: AdvertisementService) 
  {
    this.advertisementservice.getAdvertisements().subscribe({
        next: (res: any) => 
        {
          if (res.isSuccess == true) 
          {
            this.ads = res.result;
          }
        },
        error: (err) => 
        {
          console.error('Advertisement API failed:', err);
        }
      });
  }

  Login() 
  {
    this.router.navigate(['login']);
  }

  Register()
  {
    this.router.navigate(['register']);
  }

  ContactMe()
  {
    this.router.navigate(['contactMe']);
  }

  OpenAccount()
  {
    this.router.navigate(['createAccount']);
  }

  ApplyForLoan()
  {
    this.router.navigate(['applyLoan']);
  }
}
