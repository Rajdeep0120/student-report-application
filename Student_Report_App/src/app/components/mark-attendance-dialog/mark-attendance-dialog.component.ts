import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AttendanceService } from '../../services/attendance.service';

@Component({
  standalone: true,
  selector: 'app-mark-attendance-dialog',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mark-attendance-dialog.component.html',
  styleUrls: ['./mark-attendance-dialog.component.css']
})
export class MarkAttendanceDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private attendanceService: AttendanceService,
    private dialogRef: MatDialogRef<MarkAttendanceDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      status: [true, Validators.required],
      date: [new Date().toISOString().slice(0, 10), Validators.required]
    });
  }

  mark() {
    if (this.form.invalid) return;

    if(this.form.value.date > new Date().toISOString().slice(0, 10)) {
      alert('Date cannot be in the future');
      return;
    }

    this.attendanceService
      .mark(this.data.id, this.form.value.date, this.form.value.status)
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: () => alert('Failed to mark attendance')
      });
  }
}