import { Injectable } from '@angular/core';
import { CategoryModel } from '../course/data-access/course.model';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private categories: CategoryModel[] = [
    { id: 1, name: 'Educational' },
    { id: 2, name: 'Programming' },
    { id: 3, name: 'Web Development' },
    { id: 4, name: 'Design' },
    { id: 5, name: 'Data Science' },
    { id: 6, name: 'Security' },
  ];

  getAllCategories(): CategoryModel[] {
    return this.categories;
  }
}
