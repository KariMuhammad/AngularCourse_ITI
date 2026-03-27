import { Component } from '@angular/core';
import { Student as StudentModel } from './data-access/student.model';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-student',
  imports: [Navbar, Footer],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student {
  student: StudentModel;

  constructor() {
    this.student = {
      id: 1,
      name: 'Karim Muhammad',
      age: 25,
      photoUrl: '/karim.jpeg',
      gender: 'male',
      position: 'Software Engineer',
      description: 'Software Engineer Motivated build inovative solutions and SOLID architecture',
      email: 'karimuhammad4455@gmail.com',
      location: 'Asyut',
      company: '_VOIS',
      twitter: 'Karim17_71',
      linkedin: 'karim-muhammad',
      github: 'karim-muhammad',
    } as StudentModel;
  }
}
