import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent],
})
export class LoginPage {
  email    = '';
  password = '';
  loading  = false;
  error    = '';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
    if (!this.email || !this.password) {
      this.error = 'Completa todos los campos.';
      return;
    }
    this.loading = true;
    this.error   = '';
    this.api.login({ email: this.email, password: this.password }).subscribe({
      next: async (res: any) => {
        await this.auth.saveSession(res.token, res.user);
        this.router.navigateByUrl('/tabs/feed', { replaceUrl: true });
      },
      error: () => {
        this.loading = false;
        this.error   = 'Correo o contraseña incorrectos.';
      },
    });
  }

  goRegister() { this.router.navigateByUrl('/register'); }
}