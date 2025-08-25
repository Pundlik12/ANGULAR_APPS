import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
//import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app/app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor, JWT_OPTIONS, JwtHelperService } from '@auth0/angular-jwt';

function tokenGetter() 
{
  return localStorage.getItem('token');
}

// // bootstrapApplication(AppComponent, appConfig)
// //   .catch((err) => console.error(err));

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
        // JwtInterceptor will be registered below
      ])
    ),
    //provideAnimations(),

    // Provide JWT options manually
    {
      provide: JWT_OPTIONS,
      useValue: {
        tokenGetter,
        allowedDomains: ['localhost:5001'],
        disallowedRoutes: [
          'http://localhost:5001/api/auth/login',
          'http://localhost:5001/api/auth/register'
        ]
      }
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    }, JwtHelperService
  ]
});
