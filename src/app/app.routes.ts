import { Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';
import { DashboardComponent } from './Components/dashboard/dashboard.component';
import { authGuard } from './Services/auth.guard';
import { LandingPageComponent } from './Components/landing-page/landing-page.component';
import { ApplyLoanComponent } from './Components/loan/apply-loan/apply-loan.component';
import { CreateAdvertisementComponent } from './Components/Advertisement/create-advertisement/create-advertisement.component';
import { ViewAdvertisementsComponent } from './Components/Advertisement/view-advertisements/view-advertisements.component';
import { ContactMeComponent } from './Components/contact-me/contact-me.component';
import { ViewAccountComponent } from './Components/Account/view-account/view-account.component';
import { CreateAccountComponent } from './Components/Account/create-account/create-account.component';
import { UpdateAccountComponent } from './Components/Account/update-account/update-account.component';

export const routes: Routes = [
  { path: '', loadComponent:()=> LandingPageComponent , pathMatch: 'full'}, 
  { path: 'login', loadComponent: () => LoginComponent },
  { path: 'register', loadComponent: () => RegisterComponent },
  { path: 'dashboard', loadComponent: () => DashboardComponent, canActivate: [authGuard] },
  { path: 'applyLoan', loadComponent: () => ApplyLoanComponent },
  { path: 'viewAccount', loadComponent: () => ViewAccountComponent },
  { path: 'createAccount', loadComponent: () => CreateAccountComponent },
  { path: 'updateAccount', loadComponent: () => UpdateAccountComponent },
  { path: 'createAdvertisement', loadComponent: () => CreateAdvertisementComponent },
  { path: 'viewAdvertisements', loadComponent: () => ViewAdvertisementsComponent },
  { path: 'contactMe', loadComponent: () => ContactMeComponent },
];