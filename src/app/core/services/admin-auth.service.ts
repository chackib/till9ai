import { HttpHeaders } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private readonly storageKey = 'till9-admin-authorization';
  private readonly authorization = signal<string | null>(sessionStorage.getItem(this.storageKey));

  readonly authenticated = computed(() => this.authorization() !== null);

  setCredentials(username: string, password: string): void {
    const value = `Basic ${btoa(`${username}:${password}`)}`;
    sessionStorage.setItem(this.storageKey, value);
    this.authorization.set(value);
  }

  clear(): void {
    sessionStorage.removeItem(this.storageKey);
    this.authorization.set(null);
  }

  headers(): HttpHeaders {
    const authorization = this.authorization();
    return authorization
      ? new HttpHeaders({ Authorization: authorization })
      : new HttpHeaders();
  }
}
