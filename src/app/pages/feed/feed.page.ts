import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  InfiniteScrollCustomEvent,
  IonContent,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonRefresher,
  IonRefresherContent,
  RefresherCustomEvent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  bookmarkOutline,
  chatbubbleOutline,
  ellipsisHorizontal,
  heart,
  heartOutline,
  imagesOutline
} from 'ionicons/icons';
import { environment } from '../../../environments/environment';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.page.html',
  styleUrls: ['./feed.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    SlicePipe,
    IonContent,
    IonIcon,
    IonRefresher,
    IonRefresherContent,
    IonInfiniteScroll,
    IonInfiniteScrollContent
  ],
})
export class FeedPage implements OnInit {
  posts: any[] = [];
  friends: any[] = [];
  currentPage = 1;
  myUserId: number | null = null;
  readonly defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    addIcons({
      bookmarkOutline,
      chatbubbleOutline,
      ellipsisHorizontal,
      heart,
      heartOutline,
      imagesOutline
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
    this.api.getFriends().subscribe((f: any) => {
      this.friends = Array.isArray(f) ? f : [];
    });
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
      this.api.unlike(post.id).subscribe(() => {
        post.liked = false;
        post.likes_count--;
      });
    } else {
      this.api.like(post.id).subscribe(() => {
        post.liked = true;
        post.likes_count++;
      });
    }
  }

  quickLike(post: any) {
    if (!post.liked) this.toggleLike(post);
  }

  getAvatarUrl(avatar?: string) {
    if (!avatar) return this.defaultAvatar;
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }

  getImageUrl(image: string) {
    if (!image) return 'assets/default-avatar.png';
    return image.startsWith('http') ? image : `${environment.storageUrl}/${image}`;
  }

  goToFriends() {
    this.router.navigate(['/tabs/explore']);
  }

  goToProfile(userId: number) {
    this.router.navigate(['/user', userId]);
  }

  goToPost(postId: number) {
    this.router.navigate(['/post', postId]);
  }
}
