import { Injectable } from '@angular/core';
import { ApiService } from './api.service';


@Injectable({ providedIn: 'root' })
export class AttendanceService {
    constructor(private api: ApiService) { }
    
    mark(studentId: number, date: string, status: boolean) {
        return this.api.post('attendance', { studentId, attendanceDate: date, status });
    }
}