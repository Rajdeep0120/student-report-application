import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportService {
    constructor(private api: ApiService) { }

    attendance(from: string, to: string) {
        return this.api.get<any>(`reports/attendance?fromDate=${from}&toDate=${to}`).pipe(
            tap(res => {
                if (res && res.items) {
                    res = res.items;
                }
                return res;
            })
        );
    }


    attendanceRange(
        from: string,
        to: string,
        status?: boolean | null,
        name?: string,
        rollNo?: string,
        page: number = 1,
        pageSize: number = 10
    ) {
        const params = new URLSearchParams();
        params.append('fromDate', from);
        params.append('toDate', to);
        if (status !== null) params.append('present', String(status));
        if (name) params.append('studentName', name);
        if (rollNo) params.append('rollNo', rollNo);
        params.append('page', String(page));
        params.append('pageSize', String(pageSize));
        return this.api.get<any>(`reports/attendance?${params.toString()}`);
    }
}
