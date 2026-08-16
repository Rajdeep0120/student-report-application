import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Student } from '../models/student.model';
import { PagedResult } from '../models/paged-result';

@Injectable({ providedIn: 'root' })
export class StudentService {
    constructor(private api: ApiService) { }

    search(q = '', page = 1, pageSize = 100) 
    { 
        return this.api.get<PagedResult<Student>>(`students?search=${encodeURIComponent(q)}&page=${page}&pageSize=${pageSize}`); 
    }

    get(id: number) 
    { 
        return this.api.get<Student>(`students/${id}`); 
    }
    
    save(dto: Partial<Student>) 
    { 
        return this.api.post<any>('students', dto); 
    }
}