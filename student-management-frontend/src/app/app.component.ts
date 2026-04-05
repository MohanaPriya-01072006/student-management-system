import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentListComponent } from './student-list/student-list.component';
import { StudentAddComponent } from './student-add/student-add.component';
import { StudentEditComponent } from './student-edit/student-edit.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StudentListComponent, StudentAddComponent, StudentEditComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'student-management-frontend';
  currentView: 'list' | 'add' | 'edit' = 'list';
  selectedStudent: any = null;

  onAddStudent() {
    this.currentView = 'add';
  }

  onEditStudent(student: any) {
    this.selectedStudent = student;
    this.currentView = 'edit';
  }

  onCancel() {
    this.currentView = 'list';
    this.selectedStudent = null;
  }

  onSaved() {
    this.currentView = 'list';
    this.selectedStudent = null;
  }
}
