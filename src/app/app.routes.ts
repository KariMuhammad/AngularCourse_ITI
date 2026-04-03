import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Course } from './course/course';
import { CourseDetails } from './course-details/course-details';
import { Order } from './order/order';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'courses', component: Course },
  { path: 'course/:id', component: CourseDetails },
  { path: 'order', component: Order },
  { path: '**', component: PageNotFound },
];
