import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  url="http://localhost:3000/students";
  
  // IN-MEMORY FALLBACK (Because you don't have MongoDB set up yet)
  private memoryStudents: any[] = [];

  constructor(private http:HttpClient){}

  getStudents(){
    return of(this.memoryStudents);
    // return this.http.get(this.url+"/all");
  }

  addStudent(data:any){
    const newStudent = { ...data, _id: Date.now().toString() };
    this.memoryStudents.push(newStudent);
    return of(newStudent);
    // return this.http.post(this.url+"/add",data);
  }

  updateStudent(id:any,data:any){
    const idx = this.memoryStudents.findIndex(s => s._id === id);
    if(idx > -1) this.memoryStudents[idx] = { ...data, _id: id };
    return of({});
    // return this.http.put(this.url+"/update/"+id,data);
  }

  deleteStudent(id:any){
    this.memoryStudents = this.memoryStudents.filter(s => s._id !== id);
    return of({});
    // return this.http.delete(this.url+"/delete/"+id);
  }
}

