import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'auth_token';
  private userKey  = 'auth_user';

  public isLoggedIn$   = new BehaviorSubject<boolean>(false);
  public currentUser$  = new BehaviorSubject<any>(null);

  constructor() { this.loadSession(); }

  async loadSession() {
    const { value }      = await Preferences.get({ key: this.tokenKey });
    const { value: user } = await Preferences.get({ key: this.userKey });
    this.isLoggedIn$.next(!!value);
    if (user) this.currentUser$.next(JSON.parse(user));
  }

  async saveSession(token: string, user: any) {
    await Preferences.set({ key: this.tokenKey, value: token });
    await Preferences.set({ key: this.userKey,  value: JSON.stringify(user) });
    this.isLoggedIn$.next(true);
    this.currentUser$.next(user);
  }

  async getToken(): Promise<string | null> {
    const { value } = await Preferences.get({ key: this.tokenKey });
    return value;
  }

  async getUser(): Promise<any | null> {
    const { value } = await Preferences.get({ key: this.userKey });
    return value ? JSON.parse(value) : null;
  }

  async logout() {
    await Preferences.remove({ key: this.tokenKey });
    await Preferences.remove({ key: this.userKey });
    this.isLoggedIn$.next(false);
    this.currentUser$.next(null);
  }
}
