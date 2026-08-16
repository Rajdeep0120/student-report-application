import { tap } from 'rxjs';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../services/report.service';

@Component({
  standalone: true,
  selector: 'app-reports',
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  from = new Date().toISOString().slice(0, 10);
  to = new Date().toISOString().slice(0, 10);
  name = '';
  rollNo = '';
  statusFilter: boolean | null = null;
  rows: any[] = [];
  presentCount = 0;
  absentCount = 0;
  loading = false;
  errorMessage = '';
  page = 1;
  pageSize = 5;
  total = 0;

  constructor(private reportService: ReportService) { }

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading = true;
    this.presentCount = 0;
    this.absentCount = 0;
    this.reportService.attendance(this.from, this.to).subscribe({
      next: data => {
        const records = Array.isArray(data) ? data : data.items;
        this.presentCount = records.filter((x: any) => x.Status === true).length;
        this.absentCount = records.filter((x: any) => x.Status === false).length;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to load report data.';
      }
    });
  }

  private validateDates(): boolean {
    const fromDate = new Date(this.from + 'T00:00:00');
    const toDate = new Date(this.to + 'T00:00:00');
    const today = new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00');

    if (fromDate > today || toDate > today) {
      this.errorMessage = 'Dates cannot be greater than today.';
      return false;
    }
    if (toDate < fromDate) {
      this.errorMessage = 'To date must be greater than or equal to From date.';
      return false;
    }
    this.errorMessage = '';
    return true;
  }

  showList(status: boolean) {
    this.statusFilter = status;
    this.page = 1;
    this.loadPageforStatus();
  }

  getStudentData(fromDate: string, toDate: string, status: boolean | null, name: string, rollNo: string, page: number, pageSize: number) {
    this.reportService
      .attendanceRange(fromDate, toDate, status, name, rollNo, page, pageSize)
      .subscribe({
        next: res => {
          this.rows = res.items || res;
          this.total = res.totalCount || res.length;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.errorMessage = 'Failed to load report data.';
        }
      });
  }

  search() {
    if (!this.validateDates()) return;

    this.statusFilter = null;
    this.page = 1;
    this.loading = true;
    this.getStudentData(this.from, this.to, null, this.name, this.rollNo, this.page, this.pageSize);
  }

  loadPage() {
    this.loading = true;
    this.getStudentData(this.from, this.to, this.statusFilter, this.name, this.rollNo, this.page, this.pageSize);
  }

  loadPageforStatus() {
    this.loading = true;
    const from = new Date().toISOString().slice(0, 10);
    const to = new Date().toISOString().slice(0, 10);
    console.log('Loading page for status:', this.statusFilter);
    this.reportService
      .attendanceRange(from, to, this.statusFilter, '', '', this.page, this.pageSize)
      .subscribe({
        next: res => {
          this.rows = res.items || res;
          this.total = res.totalCount || res.length;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.errorMessage = 'Failed to load report data.';
        }
      });
  }

  nextPage() {
    if (this.page * this.pageSize < this.total) {
      this.page++;
      this.loadPage();
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadPage();
    }
  }

  reset() {
    this.from = new Date().toISOString().slice(0, 10);
    this.to = new Date().toISOString().slice(0, 10);
    this.name = '';
    this.rollNo = '';
    this.statusFilter = null;
    this.rows = [];
    this.loadDashboard();
  }

  backToDashboard() {
    this.rows = [];
    this.statusFilter = null;
  }
}
