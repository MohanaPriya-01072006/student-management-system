import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-edit.component.html',
  styleUrls: ['./student-edit.component.css']
})
export class StudentEditComponent implements OnInit {
  @Input() studentData: any;
  student: any = {};

  @Output() cancel = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    // Clone to avoid mutating list logic immediately
    this.student = { ...this.studentData };
  }

  onSubmit() {
    this.studentService.updateStudent(this.student._id, this.student).subscribe({
      next: () => {
        alert('Updated Successfully');
        this.saved.emit();
      },
      error: (err) => {
        console.error(err);
        alert('Failed to update student. Make sure MongoDB database is running!');
      }
    });
  }

  onCancel() {
    this.cancel.emit();
  }
}
