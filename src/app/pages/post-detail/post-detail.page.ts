import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonButtons, IonBackButton, IonIcon, IonSpinner 
} from '@ionic/angular/standalone';
import { ApiService } from '../../services/api.service';
import { environment } from '../../../environments/environment';
import { addIcons } from 'ionicons';
import { heart, chatbubbleOutline, personCircleOutline, shareOutline } from 'ionicons/icons';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.page.html',
  styleUrls: ['./post-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, 
    IonContent, IonButtons, IonBackButton, IonIcon, IonSpinner
  ]
})
export class PostDetailPage implements OnInit {
  post: any = null;

  constructor(private route: ActivatedRoute, private api: ApiService) {
    addIcons({ heart, chatbubbleOutline, personCircleOutline, shareOutline });
  }

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loadPost(id);
  }

  loadPost(id: number) {
    this.api.getPost(id).subscribe({
      next: (res) => {
        this.post = res;
      },
      error: (err) => console.error('Error al cargar el post', err)
    });
  }

  getImageUrl(image: string) {
    if (!image) return 'assets/default-avatar.png';
    return image.startsWith('http') ? image : `${environment.storageUrl}/${image}`;
  }
}
