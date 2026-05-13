import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent],
})
export class RegisterPage {
  name     = '';
  username = '';
  email    = '';
  password = '';
  loading  = false;
  error    = '';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  register() {
    const name = this.name.trim();
    const username = this.username.trim();
    const email = this.email.trim().toLowerCase();
    const password = this.password.trim();

    if (!name || !username || !email || !password) {
      this.error = 'Por favor completa todos los campos.';
      return;
    }

    this.loading = true;
    this.error = '';
    this.api.register({
      name,
      username,
      email,
      password,
    }).subscribe({
      next: async (res: any) => {
        await this.auth.saveSession(res.token, res.user);
        this.router.navigateByUrl('/tabs/feed', { replaceUrl: true });
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Error al registrarse.';
      },
    });
  }

  goLogin() {
    this.router.navigateByUrl('/login');
  }
}
