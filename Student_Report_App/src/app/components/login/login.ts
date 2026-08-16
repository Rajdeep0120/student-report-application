import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';


@Component({
    standalone: true,
    selector: 'app-login',
    imports: [CommonModule, FormsModule],
    templateUrl: './login.html',
    styleUrls: ['./login.css']
})
export class LoginComponent {
    userName = '';
    password = '';
    error = '';
    constructor(private auth: AuthService, private router: Router) { }
    login() {
        this.error = '';
        if (!this.userName || !this.password) {
            this.error = 'Please enter both username and password';
            return;
        }
        this.auth.login(this.userName, this.password).subscribe({
            next: () => this.router.navigate(['/students']),
            error: err => this.error = err?.error?.message || 'Login failed'
        });
    }
}