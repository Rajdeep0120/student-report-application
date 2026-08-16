import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { AttendanceService } from '../../services/attendance.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { StudentDialogComponent } from '../student-dialog/student-dialog.component';
import { MarkAttendanceDialogComponent } from '../mark-attendance-dialog/mark-attendance-dialog.component';

@Component({
  standalone: true,
  selector: 'app-student-list',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatRadioModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    StudentDialogComponent,
    MarkAttendanceDialogComponent
  ],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentsListComponent implements OnInit {
  fb = inject(FormBuilder);
  svc = inject(StudentService);
  att = inject(AttendanceService);
  dialog = inject(MatDialog);

  students: any[] = [];
  loading = false;
  error = '';
  searchCtrl = this.fb.control('');

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.search(this.searchCtrl.value || '').subscribe({
      next: (res: any) => {
        this.students = res.items || [];
        this.loading = false;
      },
      error: err => {
        this.error = err.message || 'Failed to load';
        this.loading = false;
      }
    });
  }

  openStudentDialog(student?: any, mode: 'Add' | 'Edit' = 'Add') {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      width: '900px',
      data: { student, mode }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.load();
    });
  }

  openAttendanceDialog(student: any) {
    const dialogRef = this.dialog.open(MarkAttendanceDialogComponent, {
      width: '700px',
      data: student
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.load();
    });
  }
}
