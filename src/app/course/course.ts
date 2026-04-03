import { Component } from '@angular/core';
import { Course as CourseModel, CategoryModel } from './data-access/course.model';
import { FormsModule } from '@angular/forms';
import { DiscountPipe } from '../pipes/discount-pipe';
import { RouterLink } from '@angular/router';
import { CategoriesService } from '../services/categories.service';
import { CoursesService } from '../services/courses.service';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-course',
  imports: [FormsModule, DiscountPipe, RouterLink],
  templateUrl: './course.html',
  styleUrl: './course.scss',
})
export class Course {
  courses: CourseModel[] = [];
  categories: CategoryModel[] = [];
  selectedCategory: string = '';

  constructor(
    private categoriesService: CategoriesService,
    private coursesService: CoursesService,
    private orderService: OrderService,
  ) {
    this.courses = this.coursesService.getAllCourses();
    this.categories = this.categoriesService.getAllCategories();
  }

  enrollCourse(course: CourseModel) {
    if (course.seats > 0) {
      course.seats -= 1;
      this.orderService.addCourse(course);
    }
  }

  get filteredCoursesByCategory(): CourseModel[] {
    if (!this.selectedCategory) return this.courses;
    return this.courses.filter((c) => c.category === this.selectedCategory);
  }
}
