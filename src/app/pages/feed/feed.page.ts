import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonButton, IonIcon, IonRefresher, IonRefresherContent,
  IonInfiniteScroll, IonInfiniteScrollContent,
  InfiniteScrollCustomEvent, RefresherCustomEvent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  heartOutline, heart, chatbubbleOutline, paperPlaneOutline,
  bookmarkOutline, ellipsisHorizontal, peopleOutline // <-- Añadido aquí
} from 'ionicons/icons';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.page.html',
  styleUrls: ['./feed.page.scss'],
  standalone: true,
  imports: [
    CommonModule, DatePipe, SlicePipe,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonButton, IonIcon, IonRefresher, IonRefresherContent,
    IonInfiniteScroll, IonInfiniteScrollContent
  ],
})
export class FeedPage implements OnInit {
  posts: any[]   = [];
  friends: any[] = [];
  currentPage    = 1;
  myUserId: number | null = null;

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    // Registramos peopleOutline para que el HTML pueda renderizarlo
    addIcons({ 
      heartOutline, heart, chatbubbleOutline, paperPlaneOutline,
      bookmarkOutline, ellipsisHorizontal, peopleOutline // <-- Añadido aquí
    });
  }

  ngOnInit() {
    this.auth.currentUser$.subscribe(u => this.myUserId = u?.id ?? null);
    this.loadFeed();
    this.loadFriends();
  }

  loadFeed() {
    this.currentPage = 1;
    this.api.getFeed(1).subscribe((res: any) => {
      this.posts = (res.data ?? res).map((p: any) => ({
        ...p,
        liked: p.likes?.some((l: any) => l.user_id === this.myUserId),
        likes_count: p.likes?.length ?? 0,
      }));
    });
  }

  loadFriends() {
    this.api.getFriends().subscribe((f: any) => this.friends = f);
  }

  refresh(event: RefresherCustomEvent) {
    this.loadFeed();
    this.loadFriends();
    event.detail.complete();
  }

  loadMore(event: InfiniteScrollCustomEvent) {
    this.currentPage++;
    this.api.getFeed(this.currentPage).subscribe((res: any) => {
      const more = (res.data ?? []).map((p: any) => ({
        ...p,
        liked: p.likes?.some((l: any) => l.user_id === this.myUserId),
        likes_count: p.likes?.length ?? 0,
      }));
      this.posts = [...this.posts, ...more];
      event.target.complete();
      if (res.current_page >= res.last_page) event.target.disabled = true;
    });
  }

  toggleLike(post: any) {
    if (post.liked) {
      this.api.unlike(post.id).subscribe(() => { post.liked = false; post.likes_count--; });
    } else {
      this.api.like(post.id).subscribe(() => { post.liked = true; post.likes_count++; });
    }
  }

  quickLike(post: any) {
    if (!post.liked) this.toggleLike(post);
  }

  getAvatarUrl(avatar?: string) {
    return avatar ? `${environment.storageUrl}/${avatar}` : 'assets/default-avatar.png';
  }

  getImageUrl(image: string) {
    return `${environment.storageUrl}/${image}`;
  }

  // --- Funciones de Navegación ---
  goToFriends() { this.router.navigate(['/friends']); } // <-- Función para tu nuevo botón
  goToProfile(userId: number) { this.router.navigate(['/user', userId]); }
  goToPost(postId: number)    { this.router.navigate(['/post', postId]); }
  goToChat()                  { this.router.navigate(['/tabs/chat']); }
}