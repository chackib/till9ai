import { Routes } from '@angular/router';
import { AdminClientsComponent } from './features/admin/clients/admin-clients.component';
import { HomePageComponent } from './features/home/home-page/home-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'admin/client', redirectTo: 'admin/clients', pathMatch: 'full' },
  { path: 'admin/clients', component: AdminClientsComponent },
  { path: '**', redirectTo: '' }
];
