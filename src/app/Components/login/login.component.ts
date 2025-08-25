import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent 
{
  // model = { username: '', password: '' };

  // constructor(private auth: AuthService, private router: Router) {}

  // Login() 
  // {
  //   debugger;
  //   this.auth.Login(this.model).subscribe((res: any) => 
  //     {
  //       this.auth.SaveToken(res.token);
  //       this.router.navigate(['/dashboard']);
  //     });
  // }

  loginForm: FormGroup;
  errorMessage: string = "";

  constructor(private auth: AuthService, private router: Router, private fb: FormBuilder) 
  {
    this.loginForm = this.fb.group(
      {
        EmailID: ['', [Validators.required, Validators.email]], 
        PasswordHash: ['', Validators.required]
      });
  }

  onSubmit()
  {
    if (this.loginForm.valid) 
    {
      this.auth.Login(this.loginForm.value).subscribe({
        next: (res: any) => 
        {
          if (res.isSuccess == true) 
          {
            this.auth.SaveToken(res.result);
            this.router.navigate(['/dashboard']);
            console.log('Login successful:', res.message);
          }
          else 
          {
            this.errorMessage = res.message || 'Login failed. Please try again.';
			      alert(this.errorMessage);
          }
        },
        error: (err) => 
        {
          console.error('Login failed:', err);
          this.errorMessage = err.error?.message || 'An error occurred. Please try again.';
		      alert(this.errorMessage);
        }
      });
    }
    else
    {
      this.loginForm.markAllAsTouched();
    }
  }
}