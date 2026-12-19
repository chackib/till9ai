import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Lead } from '../models/lead.model';
import { AdminAuthService } from './admin-auth.service';

@Injectable({ providedIn: 'root' })
export class AdminLeadService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AdminAuthService);

  findAll(): Promise<Lead[]> {
    return firstValueFrom(
      this.http.get<Lead[]>('/api/admin/leads', {
        headers: this.auth.headers()
      })
    );
  }
}
