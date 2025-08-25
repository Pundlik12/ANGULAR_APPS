import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoanService } from '../../../Services/loan.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-apply-loan',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './apply-loan.component.html',
  styleUrl: './apply-loan.component.css'
})

export class ApplyLoanComponent implements OnInit
{
	loanForm!: FormGroup;
  loanModel: any;
 
	constructor(private fb: FormBuilder, private loanService: LoanService) {}
 
	ngOnInit(): void 
	{
		this.loanForm = this.fb.group({
      FirstName: ['', [Validators.required, Validators.maxLength(20)]],
      MiddleName: ['', Validators.maxLength(20)],
      LastName: ['', [Validators.required, Validators.maxLength(50)]],
      DateOfBirth: ['', Validators.required],
      Age: ['', Validators.required],
      Gender: ['', Validators.required],
      PermenentAddress: ['', [Validators.required, Validators.maxLength(150)]],
      ResidentAddress: ['', [Validators.required, Validators.maxLength(150)]],
		  MobileNumber: ['', [Validators.required, Validators.maxLength(12)]],
      EmailID: ['', [Validators.required, Validators.email]],
      AadharNumber: ['', [Validators.required, Validators.maxLength(15)]],
      PANNumber: ['', [Validators.required, Validators.maxLength(15)]],
      Occupation: ['', Validators.required],
      AnnualIncome: ['', Validators.required],
      LoanAmount: ['', Validators.required],
      LoanPurpose: ['', [Validators.required, Validators.maxLength(150)]],
      ReturnPeriodInMonths: ['', Validators.required]
    });

    //   this.loanForm = this.fb.group({
    //   FirstName: ['', [Validators.required, Validators.maxLength(50)]],
    //   MiddleName: ['', Validators.maxLength(50)],
    //   LastName: ['', [Validators.required, Validators.maxLength(50)]],
    //   DateOfBirth: ['', Validators.required],
    //   Age: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    //   Gender: ['', Validators.required],
    //   PermenentAddress: ['', [Validators.required, Validators.maxLength(200)]],
    //   ResidentAddress: ['', [Validators.required, Validators.maxLength(200)]],
    //   MobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    //   EmailID: ['', [ Validators.required, Validators.email, Validators.maxLength(100)]],
    //   AadharNumber: ['', [Validators.required, Validators.pattern(/^\d{12}$/) // 12-digit numeric]],
    //   PANNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/), Validators.maxLength(10)]],
    //   Occupation: ['', [Validators.required, Validators.maxLength(100)]],
    //   AnnualIncome: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    //   LoanAmount: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    //   LoanPurpose: ['', [Validators.required, Validators.maxLength(200)]],
    //   ReturnPeriodInMonths: ['', [Validators.required, Validators.pattern(/^\d+$/)]]
    // });
  }
 
  submitForm(): void 
  {
    debugger;
    if (this.loanForm.valid) 
	  {
      this.loanModel = this.loanForm.value;
      this.loanModel.IsApproved = false;
      this.loanModel.ApplicationDate = new Date();

      this.loanService.createLoan(this.loanModel).subscribe({
        next: (res: any) => 
        {
          if (res.isSuccess == true) 
          {
            this.loanForm.reset({Gender: 'Select'});
            alert(res.message);
          }
          else 
          {
			      alert(res.message);
          }
        },
        error: (err) => 
        {
		      alert(err);
        }
      });
    }
    else 
    {
      this.loanForm.markAllAsTouched();
    }
  }
  
  isInvalid(controlName: string): boolean 
  {
    const control = this.loanForm.get(controlName);
    return control?.touched && control?.invalid || false;
  }
}
