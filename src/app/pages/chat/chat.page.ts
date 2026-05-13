import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonFooter, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { send } from 'ionicons/icons';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, DatePipe,
    IonContent, IonFooter, IonIcon
  ],
})
export class ChatPage implements OnInit, OnDestroy {
  @ViewChild('content') content: any;

  messages:  any[]   = [];
  newMessage = '';
  userId!:   number;
  myUser:    any     = null;
  otherUser: any     = null;
  private pollSub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private auth: AuthService
  ) {
    addIcons({ send });
  }

  ngOnInit() {
    this.userId = +this.route.snapshot.paramMap.get('userId')!;
    this.auth.currentUser$.subscribe(u => this.myUser = u);
    this.loadMessages();

    this.pollSub = interval(3000)
      .pipe(switchMap(() => this.api.getConversation(this.userId)))
      .subscribe((msgs: any) => {
        this.messages = msgs;
        this.resolveOtherUser(msgs);
        setTimeout(() => this.content?.scrollToBottom(300), 100);
      });
  }

  loadMessages() {
    this.api.getConversation(this.userId).subscribe((msgs: any) => {
      this.messages = msgs;
      this.resolveOtherUser(msgs);
      setTimeout(() => this.content?.scrollToBottom(0), 100);
    });
    // Cargar perfil del otro usuario
    this.api.getProfile(this.userId).subscribe((res: any) => {
      this.otherUser = res.user;
    });
  }

  resolveOtherUser(msgs: any[]) {
    if (!this.otherUser && msgs.length > 0) {
      const msg = msgs[0];
      this.otherUser = msg.sender_id === this.myUser?.id
        ? msg.receiver
        : msg.sender;
    }
  }

  send() {
    if (!this.newMessage.trim()) return;
    const body = this.newMessage;
    this.newMessage = '';
    this.api.sendMessage(this.userId, body).subscribe((msg: any) => {
      this.messages.push(msg);
      setTimeout(() => this.content?.scrollToBottom(300), 100);
    });
  }

  isMe(msg: any): boolean {
    return msg.sender_id === this.myUser?.id;
  }

  getAvatarUrl(avatar?: string) {
    if (!avatar) return 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }

  ngOnDestroy() {
    this.pollSub?.unsubscribe();
  }
}
