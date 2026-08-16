import { Component, provideZoneChangeDetection } from '@angular/core';
import { RouterOutlet, RouterLink, provideRouter } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, RouterOutlet, RouterLink],
templateUrl: './app.component.html',
styleUrl: './app.component.css'
})
export class AppComponent {
    title = 'Student Report App';
    isLoggedIn = false;

    constructor() {}

    ngDoCheck() {
      this.isLoggedIn = !!localStorage.getItem('token');
    }

    logout() {
        localStorage.removeItem('token');
        window.location.reload();
    }
}
