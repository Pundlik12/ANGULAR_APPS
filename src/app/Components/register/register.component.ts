import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent 
{
  registerForm: FormGroup;
  registerModel: any;
  errorMessage: string = "";

  constructor(private auth: AuthService, private router: Router, private fb: FormBuilder) 
  {
    this.registerForm = this.fb.group(
      {
        firstName: ['', [Validators.required]],
        middleName: ['', [Validators.required]], 
        lastName: ['', Validators.required],
        emailID: ['', [Validators.required, Validators.email]],
        passwordHash: ['', Validators.required],
        roleIDs: ['', Validators.required]
      });
  }

  onSubmit() 
  {
    if (this.registerForm.valid) 
    {
      this.registerModel = this.registerForm.value;
      this.registerModel.isActive = "true";
      this.registerModel.roleIDs = [this.registerModel.roleIDs];
      
      this.auth.Register(this.registerModel).subscribe({
        next: (res: any) => 
        {
          if (res.isSuccess == true) 
          {
            alert('User registerd sucessfully.');
            this.router.navigate(['/login']);
          }
          else 
          {
            this.errorMessage = res.message || 'Register failed. Please try again.';
          }
        },
        error: (err) => 
        {
          console.error('Register failed:', err);
          this.errorMessage = err.error?.message || 'An error occurred. Please try again.';
        }
      });
    }
    else
    {
      this.registerForm.markAllAsTouched();
    }
  }
}
