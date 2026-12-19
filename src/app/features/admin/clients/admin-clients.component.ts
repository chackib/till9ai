import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Lead } from '../../../core/models/lead.model';
import { AdminAuthService } from '../../../core/services/admin-auth.service';
import { AdminLeadService } from '../../../core/services/admin-lead.service';

@Component({
  selector: 'app-admin-clients',
  imports: [DatePipe, FormsModule],
  templateUrl: './admin-clients.component.html',
  styleUrl: './admin-clients.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminClientsComponent {
  readonly auth = inject(AdminAuthService);
  private readonly leadService = inject(AdminLeadService);

  readonly leads = signal<Lead[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly query = signal('');
  readonly filteredLeads = computed(() => {
    const query = this.query().trim().toLowerCase();
    if (!query) return this.leads();

    return this.leads().filter(lead =>
      [lead.name, lead.businessType, lead.email, lead.phone, lead.problem]
        .some(value => value?.toLowerCase().includes(query))
    );
  });

  username = '';
  password = '';

  constructor() {
    if (this.auth.authenticated()) {
      void this.loadLeads();
    }
  }

  async login(): Promise<void> {
    if (!this.username.trim() || !this.password) return;

    this.auth.setCredentials(this.username.trim(), this.password);
    this.password = '';
    await this.loadLeads(true);
  }

  logout(): void {
    this.auth.clear();
    this.leads.set([]);
    this.error.set('');
  }

  async loadLeads(clearCredentialsOnUnauthorized = false): Promise<void> {
    this.loading.set(true);
    this.error.set('');

    try {
      this.leads.set(await this.leadService.findAll());
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        if (clearCredentialsOnUnauthorized || this.auth.authenticated()) {
          this.auth.clear();
        }
        this.error.set('Incorrect username or password.');
      } else {
        this.error.set('Unable to load clients. Please try again.');
      }
    } finally {
      this.loading.set(false);
    }
  }
}
