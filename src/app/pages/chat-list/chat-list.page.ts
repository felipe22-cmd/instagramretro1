import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chatbubblesOutline, createOutline } from 'ionicons/icons';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-chat-list',
  templateUrl: './chat-list.page.html',
  styleUrls: ['./chat-list.page.scss'],
  standalone: true,
  imports: [
    CommonModule, DatePipe, SlicePipe,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonButton, IonIcon
  ],
})
export class ChatListPage implements OnInit {
  chats: any[]  = [];
  myUser: any   = null;

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    addIcons({ chatbubblesOutline, createOutline });
  }

  ngOnInit() {
    this.auth.currentUser$.subscribe(u => this.myUser = u);
    this.api.getChatList().subscribe((c: any) => this.chats = c);
  }

  getOtherUser(chat: any) {
    return chat.sender_id === this.myUser?.id ? chat.receiver : chat.sender;
  }

  openChat(chat: any) {
    const other = this.getOtherUser(chat);
    this.router.navigate(['/chat', other.id]);
  }

  newChat() {
    this.router.navigate(['/tabs/feed']);
  }

  getAvatarUrl(avatar?: string) {
    return avatar ? `${environment.storageUrl}/${avatar}` : 'assets/default-avatar.png';
  }
}