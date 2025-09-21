import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { ComingSoon } from './coming-soon/coming-soon';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about-us', component: AboutUs },
  { path: 'contact-us', component: ContactUs },
  { path: 'services', component: ComingSoon },
  { path: 'case-studies', component: ComingSoon },
];
