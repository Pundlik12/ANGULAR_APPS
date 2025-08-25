import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ApiResponse<T> 
{
  result: T;
  issuccess: boolean;
  message: string;
}

export interface AdvertisementPayload 
{
  Title: string;
  Description: string;
  ImageUrl: string;
}

@Injectable({
  providedIn: 'root'
})

export class AdvertisementService 
{
  private baseUrl: string = "https://localhost:7003/api/Advertisement";
  
  constructor(private http: HttpClient) {}

  getAdvertisements(): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.get<ApiResponse<any>>(this.baseUrl);
  }
 
  getAdvertisementById(id: number): Observable<ApiResponse<any>> 
  {
    debugger;
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/${id}`);
  }
 
  createAdvertisement(Payload: AdvertisementPayload): Observable<ApiResponse<any>> 
  {
    debugger;
	  return this.http.post<ApiResponse<any>>(this.baseUrl, Payload);
  }
 
  updateAdvertisement(id: number, Payload: AdvertisementPayload): Observable<any> 
  {
    debugger;
    return this.http.put<ApiResponse<any>>(`${this.baseUrl}/${id}`, Payload);
  }
 
  deleteAdvertisement(id: number): Observable<any> 
  {
    debugger;
    return this.http.delete<ApiResponse<any>>(`${this.baseUrl}/${id}`);
  }
}
