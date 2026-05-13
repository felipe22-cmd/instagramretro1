import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { imageOutline } from 'ionicons/icons';
import { environment } from '../../../environments/environment';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-new-post',
  templateUrl: './new-post.page.html',
  styleUrls: ['./new-post.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonIcon, IonSpinner]
})
export class NewPostPage implements OnInit, OnDestroy {
  currentUser: any = null;
  caption = '';
  selectedFile: File | null = null;
  previewUrl = '';
  loading = false;
  error = '';
  readonly defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    addIcons({ imageOutline });
  }

  ngOnInit() {
    this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  chooseFile(input: HTMLInputElement) {
    input.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (this.previewUrl) URL.revokeObjectURL(this.previewUrl);
    this.selectedFile = file;
    this.previewUrl = URL.createObjectURL(file);
    this.error = '';
  }

  publish() {
    if (!this.selectedFile) {
      this.error = 'Selecciona una imagen para publicar.';
      return;
    }

    const data = new FormData();
    data.append('image', this.selectedFile);
    data.append('caption', this.caption);

    this.loading = true;
    this.error = '';

    this.api.createPost(data).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/tabs/profile');
      },
      error: () => {
        this.loading = false;
        this.error = 'No se pudo publicar. Revisa el archivo e intenta otra vez.';
      }
    });
  }

  getAvatarUrl(avatar?: string): string {
    if (!avatar) return this.defaultAvatar;
    return avatar.startsWith('http') ? avatar : `${environment.storageUrl}/${avatar}`;
  }

  ngOnDestroy() {
    if (this.previewUrl) URL.revokeObjectURL(this.previewUrl);
  }
}
