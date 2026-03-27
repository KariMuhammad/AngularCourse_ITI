import { Component, signal } from '@angular/core';
import { Course } from './course/course';

@Component({
  selector: 'app-root',
  imports: [Course],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('course-catalog');
}
