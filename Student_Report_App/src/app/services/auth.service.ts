import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { BehaviorSubject, tap } from 'rxjs';
import { User } from '../models/user.model';


@Injectable({ providedIn: 'root' })
export class AuthService {
    private user$ = new BehaviorSubject<User | null>(null);
    constructor(private api: ApiService) {
        const t = localStorage.getItem('token');
        if (t) { this.parseAndSet(t); }
    }

    login(userName: string, password: string) {
        return this.api.post<any>('auth/login', { userName, password }).pipe(
            tap(res => {
                localStorage.setItem('token', res.token);
                this.parseAndSet(res.token);
            })
        );
    }

    logout() {
        localStorage.removeItem('token'); 
        this.user$.next(null);
    }

    getUser() {
        return this.user$.asObservable();
    }

    private parseAndSet(jwt: string) {
        try {
            const payload = JSON.parse(atob(jwt.split('.')[1]));

            const user: User = { id: +payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] || +payload['nameid'] || +payload['sub'] || +payload['nameidentifier'] || 0, userName: payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || payload['unique_name'] || '' };

            this.user$.next(user);
        } catch {
            this.user$.next(null);
        }
    }

    getToken() {
        return localStorage.getItem('token');
    }
}