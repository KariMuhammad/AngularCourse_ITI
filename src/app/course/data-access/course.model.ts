export interface Course {
  id: string;
  title: string;
  instructor: string;
  price: number;
  seats: number;
  image: string;
  category: CategoryModel['name'];
}

export interface CategoryModel {
  id: number;
  name: string;
}
