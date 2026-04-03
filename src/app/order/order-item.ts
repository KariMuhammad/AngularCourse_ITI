import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Course } from '../course/data-access/course.model';

@Component({
  selector: 'app-order-item',
  templateUrl: './order-item.html',
})
export class OrderItem {
  @Input() course: Course | null = null;
  @Output() removeItem = new EventEmitter<string>();

  onRemove(): void {
    if (this.course) {
      this.removeItem.emit(this.course.id);
    }
  }
}
