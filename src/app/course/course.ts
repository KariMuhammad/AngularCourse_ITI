import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course as CourseModel } from './data-access/course.model';
import { Category } from '../category/category';

@Component({
  selector: 'app-course',
  imports: [CommonModule, Category],
  templateUrl: './course.html',
  styleUrl: './course.scss',
})
export class Course {
  courses: CourseModel[] = [
    {
      id: '1',
      title: 'How to Learn Angular in 24 Hours',
      instructor: 'Mona Soliman',
      price: 245,
      seats: 30,
      image: 'https://placehold.co/300x180?text=Angular',
      category: 'Educational',
    },
    {
      id: '2',
      title: 'Mastering TypeScript from Zero to Hero',
      instructor: 'Ahmed Hassan',
      price: 199,
      seats: 25,
      image: 'https://placehold.co/300x180?text=TypeScript',
      category: 'Programming',
    },
    {
      id: '3',
      title: 'Full-Stack Web Development with Node.js',
      instructor: 'Sara El-Sayed',
      price: 349,
      seats: 20,
      image: 'https://placehold.co/300x180?text=Node.js',
      category: 'Web Development',
    },
    {
      id: '4',
      title: 'UI/UX Design Principles for Developers',
      instructor: 'Omar Khaled',
      price: 179,
      seats: 40,
      image: 'https://placehold.co/300x180?text=UI+UX',
      category: 'Design',
    },
    {
      id: '5',
      title: 'Python for Data Science and Machine Learning',
      instructor: 'Layla Ibrahim',
      price: 399,
      seats: 15,
      image: 'https://placehold.co/300x180?text=Python',
      category: 'Data Science',
    },
    {
      id: '6',
      title: 'React.js: Building Modern Web Applications',
      instructor: 'Youssef Nasser',
      price: 279,
      seats: 35,
      image: 'https://placehold.co/300x180?text=React',
      category: 'Web Development',
    },
    {
      id: '7',
      title: 'Cybersecurity Fundamentals and Ethical Hacking',
      instructor: 'Nadia Fouad',
      price: 459,
      seats: 18,
      image: 'https://placehold.co/300x180?text=Security',
      category: 'Security',
    },
  ];
  filteredCourses: CourseModel[] = [];

  constructor() {
    this.filteredCourses = this.courses;
  }

  decreaseSeats(courseId: string) {
    const course = this.courses.find((c) => c.id === courseId);
    if (course) {
      course.seats -= 1;
    }
  }

  filtereCourses(category: string) {
    this.filteredCourses = this.courses.filter((c) => c.category === category);
  }
}
