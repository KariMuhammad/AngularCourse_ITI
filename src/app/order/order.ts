import { Component } from '@angular/core';
import { OrderItem } from './order-item';
import { OrderService } from '../services/order.service';
import { Course } from '../course/data-access/course.model';

@Component({
  selector: 'app-order',
  imports: [OrderItem],
  templateUrl: './order.html',
})
export class Order {
  enrolledCourses: Course[] = [];
  totalPrice: number = 0;

  constructor(private orderService: OrderService) {
    this.enrolledCourses = this.orderService.getCourses();
    this.totalPrice = this.orderService.getTotalPrice();
  }

  onRemoveCourse(courseId: string): void {
    this.orderService.removeCourse(courseId);
    this.enrolledCourses = this.orderService.getCourses();
    this.totalPrice = this.orderService.getTotalPrice();
  }
}
