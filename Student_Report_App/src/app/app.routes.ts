import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { StudentsListComponent } from './components/student-list/student-list.component';
import { ReportsComponent } from './components/reports/reports.component';
import { AuthGuard } from './guards/auth.guard';


export const routes: Routes = [
{ path: '', redirectTo: 'students', pathMatch: 'full' },
{ path: 'login', component: LoginComponent },
{ path: 'students', component: StudentsListComponent, canActivate: [AuthGuard] },
{ path: 'reports', component: ReportsComponent, canActivate: [AuthGuard] },
{ path: '**', redirectTo: 'students' }
];
