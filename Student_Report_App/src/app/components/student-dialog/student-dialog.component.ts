import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';

@Component({
  standalone: true,
  selector: 'app-student-dialog',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-dialog.component.html',
  styleUrls: ['./student-dialog.component.css']
})
export class StudentDialogComponent {
  form: FormGroup;
  get students() { return this.form.get('students') as FormArray; }
  mode: string = '';
  classList = [
    { id: 1, name: '5A' },
    { id: 2, name: '5B' },
    { id: 3, name: '5C' }
  ];

  constructor(
    private fb: FormBuilder,
    private svc: StudentService,
    private dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.mode = data.mode || 'Add';
    this.form = this.fb.group({
      students: this.fb.array([
        this.createStudentGroup(data.student)
      ])
    });
    console.log('Dialog data:', data);
  }

  createStudentGroup(student?: any) {
    return this.fb.group({
      id: [student?.id || 0],
      firstName: [student?.firstName || '', Validators.required],
      lastName: [student?.lastName || '', Validators.required],
      rollNo: [student?.rollNo || '', Validators.required],
      classId: [student?.classId || '', Validators.required]
    });
  }

  addMore() {
    this.students.push(this.createStudentGroup());
  }

  save() {
    if (this.form.invalid) {
      alert('Please fill all required fields');
      return;
    }

    const list = this.form.value.students;
    const saveCalls = list.map((s: any) => this.svc.save(s));
    Promise.all(saveCalls.map((c: any) => c.toPromise()))
      .then(() => this.dialogRef.close(true))
      .catch(() => alert('Failed to save'));
  }
}
