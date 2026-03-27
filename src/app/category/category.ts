import { Component } from '@angular/core';
import { CategoryModel } from './data-access/category.model';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.scss',
})
export class Category {
  categories: CategoryModel[] = [
    { id: 1, name: 'Educational' },
    { id: 2, name: 'Programming' },
    { id: 3, name: 'Web Development' },
    { id: 4, name: 'Design' },
    { id: 5, name: 'Data Science' },
    { id: 6, name: 'Security' },
  ];
}
