import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then(m => m.RegisterPage),
  },
  {
    path: 'tabs',
    loadComponent: () =>
      import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      {
        path: 'feed',
        loadComponent: () =>
          import('./pages/feed/feed.page').then(m => m.FeedPage),
      },
      {
        path: 'explore',
        loadComponent: () =>
          import('./pages/search/search.page').then(m => m.SearchPage),
      },
      {
        path: 'create',
        loadComponent: () =>
          import('./pages/new-post/new-post.page').then(m => m.NewPostPage),
      },
      {
        path: 'chat',
        loadComponent: () =>
          import('./pages/chat-list/chat-list.page').then(m => m.ChatListPage),
      },
      {
        path: 'chat/:userId',
        loadComponent: () =>
          import('./pages/chat/chat.page').then(m => m.ChatPage),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.page').then(m => m.ProfilePage),
      },
      {
        path: '',
        redirectTo: 'feed',
        pathMatch: 'full',
      },
    ],
  },
 {
  path: 'post/:id',
  loadComponent: () =>
    import('./pages/post-detail/post-detail.page').then(m => m.PostDetailPage),
},
  /* SOLUCIÓN AQUÍ: 
    Cambiamos UserProfilePage por ProfilePage. 
    Ahora 'user/:id' usará el diseño de Instagram que ya programamos.
  */
  {
    path: 'user/:id',
    loadComponent: () =>
      import('./pages/profile/profile.page').then(m => m.ProfilePage),
  },
  {
    path: 'chat/:userId',
    loadComponent: () =>
      import('./pages/chat/chat.page').then(m => m.ChatPage),
  },
  {
    path: 'friends',
    loadComponent: () =>
      import('./pages/friends/friends.page').then(m => m.FriendsPage),
  },
  // Comodín para rutas no encontradas (opcional pero recomendado)
  {
    path: '**',
    redirectTo: 'tabs/feed'
  }
];
