import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  bookmarkOutline,
  gridOutline,
  imagesOutline,
  pricetagOutline,
  settingsOutline
} from 'ionicons/icons';
import { environment } from '../../../environments/environment';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, IonSpinner],
})
export class ProfilePage implements OnInit {
  profile: any = null;
  alreadyFriend = false;
  friendsCount = 0;
  userId: number | null = null;
  myUserId: number | null = null;
  readonly defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private auth: AuthService
  ) {
    addIcons({
      bookmarkOutline,
      gridOutline,
      imagesOutline,
      pricetagOutline,
      settingsOutline
    });
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');

    this.auth.currentUser$.subscribe(user => {
      this.myUserId = user?.id ?? null;
      if (!idParam && user?.id && this.userId !== user.id) {
        this.userId = user.id;
        this.loadProfile();
      }
    });

    if (idParam) {
      this.userId = +idParam;
      this.loadProfile();
    }
  }

  loadProfile() {
    if (!this.userId) return;

    this.profile = null;

    this.api.getProfile(this.userId).subscribe({
      next: (res: any) => {
        this.profile = res;
        if (this.profile.posts) {
          this.profile.posts = this.profile.posts.map((p: any) => ({
            ...p,
            caption: p.description ?? p.caption ?? ''
          }));
        }
      },
      error: (err) => {
        console.error('Error cargando el perfil:', err);
      }
    });

    this.api.getFriends().subscribe({
      next: (friends: any[]) => {
        const friendList = Array.isArray(friends) ? friends : [];
        this.friendsCount = friendList.length;
        this.alreadyFriend = friendList.some(f => f.id === this.userId);
      },
      error: (err) => console.error('Error cargando amigos:', err)
    });
  }

  sendFriendRequest() {
    if (!this.userId) return;

    this.api.sendFriendRequest(this.userId).subscribe({
      next: () => {
        this.alreadyFriend = true;
        this.friendsCount++;
      },
      error: (err) => console.error('Error al intentar seguir al usuario:', err)
    });
  }

  sendMessage() {
    if (this.userId) this.router.navigate(['/tabs/chat', this.userId]);
  }

  goToPost(postId: number) {
    if (postId) this.router.navigate(['/post', postId]);
  }

  get username(): string {
    return this.profile?.user?.profile?.username || this.profile?.user?.name || 'sarahj';
  }

  getAvatarUrl(avatar?: string) {
    if (!avatar || avatar === 'undefined') return this.defaultAvatar;
    if (avatar.startsWith('http')) return avatar;
    return `${environment.storageUrl}/${avatar}`;
  }

  getImageUrl(image: string) {
    if (!image || image === 'undefined') return 'assets/default-avatar.png';
    if (image.startsWith('http')) return image;
    return `${environment.storageUrl}/${image}`;
  }
}
