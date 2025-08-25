import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ConfigService 
{
  private myConfig: any;
  private url: string = "";

  constructor(private http: HttpClient) {}

  loadConfig()
  {
    debugger;
    this.http.get('/assets/config.json').subscribe({
      next: data => this.myConfig = data,
      error: err => console.error('Failed to load config:', err)
    });
  }

  getApiUrl(serviceName: string): string 
  {
    debugger;
    this.url = this.myConfig?.apiUrls?.[serviceName] || '';
    return this.url
  } 
}
