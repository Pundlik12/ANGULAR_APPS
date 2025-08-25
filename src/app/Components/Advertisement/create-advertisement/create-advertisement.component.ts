import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdvertisementService } from '../../../Services/advertisement.service';

@Component({
  selector: 'app-create-advertisement',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-advertisement.component.html',
  styleUrl: './create-advertisement.component.css'
})

export class CreateAdvertisementComponent 
{
  advertisementForm: FormGroup;
  advertisementModel: any;
  errorMessage: string = "";

  constructor(private advertisementService: AdvertisementService, private router: Router, private fb: FormBuilder) 
  {
    this.advertisementForm = this.fb.group(
      {
        Title: ['', [Validators.required, Validators.maxLength(50)]],
        Description: ['', [Validators.required], Validators.maxLength(150)], 
        ImageUrl: ['', Validators.required]
      });
  }

  onSubmit() 
  {
    debugger;
    if (this.advertisementForm.valid) 
    {
      this.advertisementModel = this.advertisementForm.value;
      //this.advertisementModel.isActive = "true";
            
      this.advertisementService.createAdvertisement(this.advertisementModel).subscribe({
        next: (res: any) => 
        {
          if (res.isSuccess == true) 
          {
            this.router.navigate(['/viewAdvertisements']);
          }
          else 
          {
            this.errorMessage = res.message || 'Advertisement failed. Please try again.';
          }
        },
        error: (err) => 
        {
          console.error('Advertisement failed:', err);
          this.errorMessage = err.error?.message || 'An error occurred. Please try again.';
        }
      });
    }
    else
    {
      this.advertisementForm.markAllAsTouched();
    }
  }
}
