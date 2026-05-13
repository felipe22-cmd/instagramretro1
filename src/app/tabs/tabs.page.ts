import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addCircleOutline,
  chatbubbleOutline,
  heart,
  homeOutline,
  logOutOutline,
  personOutline,
  searchOutline
} from 'ionicons/icons';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, IonIcon, IonRouterOutlet],
})
export class TabsPage {
  currentUser: any = null;
  readonly defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
    addIcons({
      addCircleOutline,
      chatbubbleOutline,
      heart,
      homeOutline,
      logOutOutline,
      personOutline,
      searchOutline
    });

    this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  get displayName(): string {
    return this.currentUser?.name || this.currentUser?.profile?.username || 'Sarah Johnson';
  }

  getAvatarUrl(avatar?: string): string {
    if (!avatar) return this.defaultAvatar;
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }

  async logout() {
    await this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
