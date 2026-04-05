import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  students: any[] = [];

  @Output() editStudent = new EventEmitter<any>();
  @Output() addStudent = new EventEmitter<void>();

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.fetchStudents();
  }

  fetchStudents() {
    this.studentService.getStudents().subscribe((data: any) => {
      this.students = data;
    });
  }

  onDelete(id: string) {
    if(confirm("Are you sure you want to delete this student?")) {
      this.studentService.deleteStudent(id).subscribe(() => {
        alert("Deleted");
        this.fetchStudents();
      });
    }
  }

  onEdit(student: any) {
    this.editStudent.emit(student);
  }

  onAddNew() {
    this.addStudent.emit();
  }
}
