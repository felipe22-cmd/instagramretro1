import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSearchbar, IonList, IonIcon,
  IonSkeletonText, IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chatbubbleEllipsesOutline, personOutline } from 'ionicons/icons';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-friends',
  templateUrl: './friends.page.html',
  styleUrls: ['./friends.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonSearchbar, IonList, IonIcon,
    IonSkeletonText, IonButtons, IonBackButton
  ],
})
export class FriendsPage implements OnInit {
  allFriends:      any[] = [];
  filteredFriends: any[] = [];
  loading = true;
  searchTerm = '';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    addIcons({ chatbubbleEllipsesOutline, personOutline });
  }

  ngOnInit() {
    this.loadFriends();
  }

  loadFriends() {
    this.loading = true;
    this.api.getFriends().subscribe({
      next: (friends: any[]) => {
        // Para cada amigo, cargamos su perfil completo (con post_count)
        const requests = friends.map(f =>
          new Promise<any>(resolve => {
            this.api.getProfile(f.id).subscribe({
              next: (profile: any) => resolve({ ...f, profile_data: profile }),
              error: () => resolve(f),
            });
          })
        );
        Promise.all(requests).then(enriched => {
          this.allFriends      = enriched;
          this.filteredFriends = enriched;
          this.loading         = false;
        });
      },
      error: () => { this.loading = false; }
    });
  }

  filterFriends(event: any) {
    const term = (event.detail.value ?? '').toLowerCase().trim();
    this.filteredFriends = term
      ? this.allFriends.filter(f =>
          f.profile?.username?.toLowerCase().includes(term) ||
          f.name?.toLowerCase().includes(term)
        )
      : [...this.allFriends];
  }

  goToProfile(userId: number) {
    this.router.navigate(['/user', userId]);
  }

  goToChat(userId: number, event: Event) {
    event.stopPropagation();
    this.router.navigate(['/tabs/chat', userId]);
  }

  getPostCount(friend: any): number {
    return friend.profile_data?.post_count ?? 0;
  }

  getAvatarUrl(avatar?: string) {
    if (!avatar) return 'assets/default-avatar.png';
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }

  trackById(_: number, item: any) { return item.id; }
}
