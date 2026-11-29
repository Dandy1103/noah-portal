import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PermissionsComponent } from './pages/permissions/permissions.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { requireSession } from './session.service';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [requireSession],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'permissions', component: PermissionsComponent },
    ],
  },
];
