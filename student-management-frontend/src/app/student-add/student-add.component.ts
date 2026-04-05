import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-add.component.html',
  styleUrls: ['./student-add.component.css']
})
export class StudentAddComponent {
  student: any = {
    name: '',
    registerNumber: '',
    department: '',
    year: null,
    email: '',
    phone: null
  };

  @Output() cancel = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  constructor(private studentService: StudentService) {}

  onSubmit() {
    this.studentService.addStudent(this.student).subscribe({
      next: () => {
        alert('Student Added');
        this.saved.emit();
      },
      error: (err) => {
        console.error(err);
        alert('Failed to save student. Make sure MongoDB database is running!');
      }
    });
  }

  onCancel() {
    this.cancel.emit();
  }
}
