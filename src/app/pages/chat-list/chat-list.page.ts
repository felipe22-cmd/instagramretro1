import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chatbubblesOutline, searchOutline } from 'ionicons/icons';
import { environment } from '../../../environments/environment';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-chat-list',
  templateUrl: './chat-list.page.html',
  styleUrls: ['./chat-list.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    FormsModule,
    IonContent,
    IonIcon,
    SlicePipe
  ],
})
export class ChatListPage implements OnInit {
  chats: any[] = [];
  filteredChats: any[] = [];
  myUser: any = null;
  searchTerm = '';
  readonly defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    addIcons({ chatbubblesOutline, searchOutline });
  }

  ngOnInit() {
    this.auth.currentUser$.subscribe(u => {
      this.myUser = u;
      this.filterChats();
    });

    this.api.getChatList().subscribe((c: any) => {
      this.chats = Array.isArray(c) ? c : [];
      this.filterChats();
    });
  }

  getOtherUser(chat: any) {
    return chat.sender_id === this.myUser?.id ? chat.receiver : chat.sender;
  }

  filterChats() {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredChats = term
      ? this.chats.filter(chat => {
          const other = this.getOtherUser(chat);
          const haystack = `${other?.name || ''} ${other?.profile?.username || ''} ${chat.body || ''}`.toLowerCase();
          return haystack.includes(term);
        })
      : [...this.chats];
  }

  openChat(chat: any) {
    const other = this.getOtherUser(chat);
    if (other?.id) this.router.navigate(['/tabs/chat', other.id]);
  }

  getAvatarUrl(avatar?: string) {
    if (!avatar) return this.defaultAvatar;
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }
}
