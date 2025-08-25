import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ApiResponse<T> 
{
  result: T;
  issuccess: boolean;
  message: string;
}

export interface LoanPayload
{
  FirstName: string;
  MiddleName: string,
  LastName: string;
  DateOfBirth: Date;
  Age: number;
  Gender: string;
  PermenentAddress: string;
  ResidentAddress: string;
  MobileNumber: string;
  EmailID: string;
  AadharNumber: string;
  PANNumber: string;
  Occupation: string;
  AnnualIncome: number;
  LoanAmount: number;
  LoanPurpose: string;
  ReturnPeriodInMonths: number;
  IsApproved: boolean;
  ApplicateDate: Date;
}

@Injectable({
  providedIn: 'root'
})

export class LoanService 
{
  private baseUrl: string = "https://localhost:7002/api/LoanApplication";
 
  constructor(private http: HttpClient) {}

  getLoans(): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.get<ApiResponse<any>>(this.baseUrl);
  }
 
  getLoanById(id: number): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/${id}`);
  }
 
  createLoan(loanPayload: LoanPayload): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/ApplyForLoan`, loanPayload);
  }
 
  updateLoan(id: number, loanPayload: LoanPayload): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, loanPayload);
  }
 
  deleteLoan(id: number): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.delete<ApiResponse<any>>(`${this.baseUrl}/${id}`);
  }  
}
