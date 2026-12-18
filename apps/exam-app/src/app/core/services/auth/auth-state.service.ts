import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

import type { LoginResponse, RegisteredUser } from '@auth/contracts';
import type { AuthSession } from '@core/interfaces/auth-session.interface';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly storageKey = 'exam_system_auth';

  private readonly _session = signal<AuthSession | null>(this.restoreSession());

  readonly user = computed(() => this._session()?.user ?? null);
  readonly token = computed(() => this._session()?.token ?? null);

  // This represents the locally stored session state.
  // Use getValidToken() for expiry-sensitive authorization checks.
  readonly isAuthenticated = computed(() => this._session() !== null);

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    const onStorageChange = (event: StorageEvent): void => {
      if (
        event.storageArea !== window.localStorage ||
        (event.key !== this.storageKey && event.key !== null)
      ) {
        return;
      }

      this._session.set(this.restoreSession());
    };

    window.addEventListener('storage', onStorageChange);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('storage', onStorageChange);
    });
  }

  setSession(response: LoginResponse): boolean {
    if (!this.isTokenValid(response.token)) {
      this.clearSession();
      return false;
    }

    const session: AuthSession = {
      token: response.token,
      user: response.user,
    };

    return this.persistSession(session);
  }

  updateUser(user: RegisteredUser, expectedToken: string): boolean {
    const session = this._session();

    if (!session) {
      return false;
    }

    if (session.user.id !== user.id || session.token !== expectedToken) {
      return false;
    }

    if (!this.isTokenValid(session.token)) {
      this.clearSession();
      return false;
    }

    const updatedSession: AuthSession = {
      ...session,
      user,
    };

    return this.persistSession(updatedSession);
  }

  getValidToken(): string | null {
    const session = this._session();

    if (!session) {
      return null;
    }

    if (!this.isTokenValid(session.token)) {
      this.clearSession();
      return null;
    }

    return session.token;
  }

  clearSession(): void {
    this._session.set(null);

    try {
      localStorage.removeItem(this.storageKey);
    } catch {
      // Storage may be unavailable.
    }
  }

  private persistSession(session: AuthSession): boolean {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(session));

      this._session.set(session);

      return true;
    } catch {
      this.clearSession();
      return false;
    }
  }

  private restoreSession(): AuthSession | null {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (!stored) {
        return null;
      }

      const parsed: unknown = JSON.parse(stored);

      if (!this.isAuthSession(parsed)) {
        localStorage.removeItem(this.storageKey);
        return null;
      }

      if (!this.isTokenValid(parsed.token)) {
        localStorage.removeItem(this.storageKey);
        return null;
      }

      return parsed;
    } catch {
      return null;
    }
  }

  private isAuthSession(value: unknown): value is AuthSession {
    if (!value || typeof value !== 'object') {
      return false;
    }

    if (!('token' in value) || typeof value.token !== 'string') {
      return false;
    }

    if (!('user' in value) || !value.user || typeof value.user !== 'object') {
      return false;
    }

    return (
      'id' in value.user &&
      typeof value.user.id === 'string' &&
      'username' in value.user &&
      typeof value.user.username === 'string'
    );
  }

  private isTokenValid(token: string): boolean {
    try {
      const parts = token.split('.');

      if (parts.length !== 3) {
        return false;
      }

      const payloadPart = parts[1].replace(/-/g, '+').replace(/_/g, '/');

      const padded = payloadPart.padEnd(Math.ceil(payloadPart.length / 4) * 4, '=');

      const payload: unknown = JSON.parse(atob(padded));

      if (
        !payload ||
        typeof payload !== 'object' ||
        !('exp' in payload) ||
        typeof payload.exp !== 'number' ||
        !Number.isFinite(payload.exp)
      ) {
        return false;
      }

      // Allow a 30-second safety margin before token expiration.
      return payload.exp * 1000 > Date.now() + 30_000;
    } catch {
      return false;
    }
  }
}
