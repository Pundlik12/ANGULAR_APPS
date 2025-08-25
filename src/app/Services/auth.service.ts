import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable } from 'rxjs';

export interface ApiResponse<T> 
{
  result: T;
  issuccess: boolean;
  message: string;
}

export interface LoginPayload 
{
  EmailID: string;
  PasswordHash: string;
}

export interface RegisterPayload 
{
  FirstName: string;
  MiddleName: string;
  LastName: string;
  EmailID: string;
  PasswordHash: string;
  RoleIDs: string;
  IsActive: string;
}

@Injectable({
  providedIn: 'root'
})

export class AuthService 
{
  private baseUrl: string = "https://localhost:7001/api/Auth";
 
  constructor(private http: HttpClient, private jwtHelper: JwtHelperService){}

  Login(payload: LoginPayload): Observable<ApiResponse<any>> 
  {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/Login`, payload);
  }

  Register(payload: RegisterPayload): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/Register`, payload);
  }
	
  SaveToken(token: string) 
  {
    debugger;
    localStorage.setItem('token', token);
  }

  getToken() 
  {
    debugger;
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean 
  {
    debugger;
    const token = this.getToken();
    return token ? !this.jwtHelper.isTokenExpired(token) : false;
  }

  logout() 
  {
    localStorage.removeItem('token');
  }
}
