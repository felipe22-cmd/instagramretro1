import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personAddOutline } from 'ionicons/icons';
import { environment } from '../../../environments/environment';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, IonSpinner, CommonModule, FormsModule]
})
export class SearchPage implements OnInit {
  users: any[] = [];
  following: any[] = [];
  searchTerm = '';
  loading = true;
  readonly defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';

  constructor(
    private api: ApiService,
    private router: Router
  ) {
    addIcons({ personAddOutline });
  }

  ngOnInit() {
    this.loadUsers();
    this.loadFollowing();
  }

  loadUsers() {
    this.loading = true;
    this.api.getUsers(this.searchTerm).subscribe({
      next: (users: any) => {
        this.users = Array.isArray(users) ? users : [];
        this.loading = false;
      },
      error: () => {
        this.users = [];
        this.loading = false;
      }
    });
  }

  loadFollowing() {
    this.api.getFriends().subscribe({
      next: (friends: any) => {
        this.following = Array.isArray(friends) ? friends : [];
      },
      error: () => {
        this.following = [];
      }
    });
  }

  filterUsers() {
    this.loadUsers();
  }

  follow(user: any, event: Event) {
    event.stopPropagation();
    if (user.is_following || user.follow_pending) return;

    this.api.sendFriendRequest(user.id).subscribe(() => {
      user.follow_pending = true;
    });
  }

  openProfile(userId: number) {
    this.router.navigate(['/user', userId]);
  }

  getAvatarUrl(avatar?: string): string {
    if (!avatar) return this.defaultAvatar;
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }
}
