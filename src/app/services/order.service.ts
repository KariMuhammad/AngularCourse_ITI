import { Injectable } from '@angular/core';
import { Course } from '../course/data-access/course.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private enrolledCourses: Course[] = [];

  addCourse(course: Course): void {
    const exists = this.enrolledCourses.find((c) => c.id === course.id);
    if (!exists) {
      this.enrolledCourses.push(course);
    }
  }

  removeCourse(courseId: string): void {
    this.enrolledCourses = this.enrolledCourses.filter((c) => c.id !== courseId);
  }

  getCourses(): Course[] {
    return this.enrolledCourses;
  }

  getTotalPrice(): number {
    return this.enrolledCourses.reduce((sum, course) => sum + course.price, 0);
  }
}
