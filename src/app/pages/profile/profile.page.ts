import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon, IonSpinner,
  IonButton // Importación necesaria para corregir error NG8001
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  heart, 
  imagesOutline, 
  personCircleOutline, 
  ellipsisVertical 
} from 'ionicons/icons';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonIcon, IonSpinner,
    IonButton // Registro del componente para que Angular lo reconozca
  ],
})
export class ProfilePage implements OnInit {
  profile: any = null;
  alreadyFriend = false;
  friendsCount = 0;
  userId!: number;
  myUserId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private auth: AuthService
  ) {
    // Registramos los iconos para su uso en el HTML
    addIcons({
      ellipsisVertical,
      heart,
      imagesOutline,
      personCircleOutline
    });
  }

  ngOnInit() {
    // Suscripción al usuario actual para identificar si es el propio perfil del usuario
    this.auth.currentUser$.subscribe(user => {
      this.myUserId = user?.id ?? null;
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.userId = +idParam;
      this.loadProfile();
    }
  }

  loadProfile() {
    // Reiniciamos el estado del perfil para mostrar el spinner de carga
    this.profile = null;

    // Obtención de datos del perfil desde la API
    this.api.getProfile(this.userId).subscribe({
      next: (res: any) => {
        this.profile = res;
        
        // Normalización de campos: asegura que 'caption' sea legible sin importar el nombre en la DB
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

    // Carga de la lista de amigos/seguidores
    this.api.getFriends().subscribe({
      next: (friends: any[]) => {
        const friendList = Array.isArray(friends) ? friends : [];
        this.friendsCount = friendList.length;
        // Verifica si el usuario actual ya sigue a este perfil
        this.alreadyFriend = friendList.some(f => f.id === this.userId);
      },
      error: (err) => console.error('Error cargando amigos:', err)
    });
  }

  sendFriendRequest() {
    this.api.sendFriendRequest(this.userId).subscribe({
      next: () => {
        this.alreadyFriend = true;
        this.friendsCount++;
      },
      error: (err) => console.error('Error al intentar seguir al usuario:', err)
    });
  }

  sendMessage() {
    this.router.navigate(['/chat', this.userId]);
  }

  goToPost(postId: number) {
    if (postId) {
      this.router.navigate(['/post', postId]);
    }
  }

  /**
   * Genera la URL para el avatar con fallback a imagen local
   */
  getAvatarUrl(avatar?: string) {
    if (!avatar || avatar === 'undefined') return 'assets/icon/favicon.png'; 
    if (avatar.startsWith('http')) return avatar;
    return `${environment.storageUrl}/${avatar}`;
  }

  /**
   * Genera la URL para las imágenes de los posts
   */
  getImageUrl(image: string) {
    if (!image || image === 'undefined') return 'assets/icon/favicon.png';
    if (image.startsWith('http')) return image;
    return `${environment.storageUrl}/${image}`;
  }
}