import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { Observable, from, switchMap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient, private auth: AuthService) {}

  private async headers(): Promise<HttpHeaders> {
    const token = await this.auth.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    });
  }

  private get$(url: string): Observable<any> {
    return from(this.headers()).pipe(
      switchMap(h => this.http.get(url, { headers: h }))
    );
  }

  private post$(url: string, body: any, isFormData = false): Observable<any> {
    return from(this.headers()).pipe(
      switchMap(h => {
        const headers = isFormData ? h.delete('Content-Type') : h;
        return this.http.post(url, body, { headers });
      })
    );
  }

  private delete$(url: string): Observable<any> {
    return from(this.headers()).pipe(
      switchMap(h => this.http.delete(url, { headers: h }))
    );
  }

  register(data: any)  { return this.http.post(`${this.base}/register`, data); }
  login(data: any)     { return this.http.post(`${this.base}/login`, data); }
  me()                 { return this.get$(`${this.base}/me`); }

  getFeed(page = 1)        { return this.get$(`${this.base}/posts?page=${page}`); }
  createPost(fd: FormData) { return this.post$(`${this.base}/posts`, fd, true); }
  getPost(id: number)      { return this.get$(`${this.base}/posts/${id}`); }
  deletePost(id: number)   { return this.delete$(`${this.base}/posts/${id}`); }

  like(postId: number)     { return this.post$(`${this.base}/posts/${postId}/like`, {}); }
  unlike(postId: number)   { return this.delete$(`${this.base}/posts/${postId}/like`); }

  getComments(postId: number)                   { return this.get$(`${this.base}/posts/${postId}/comments`); }
  addComment(postId: number, content: string)   { return this.post$(`${this.base}/posts/${postId}/comments`, { content }); }

  getProfile(userId: number)    { return this.get$(`${this.base}/profile/${userId}`); }
  updateProfile(fd: FormData)   { return this.post$(`${this.base}/profile/update`, fd, true); }
  getUsers(search = '') {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return this.get$(`${this.base}/users${query}`);
  }

  getFriends()                              { return this.get$(`${this.base}/friends`); }
  getPendingRequests()                      { return this.get$(`${this.base}/friendships/pending`); }
  sendFriendRequest(userId: number)         { return this.post$(`${this.base}/users/${userId}/friend`, {}); }
  acceptFriendRequest(friendshipId: number) { return this.post$(`${this.base}/friendships/${friendshipId}/accept`, {}); }

  getChatList()                           { return this.get$(`${this.base}/messages`); }
  getConversation(userId: number)         { return this.get$(`${this.base}/messages/${userId}`); }
  sendMessage(userId: number, body: string) { return this.post$(`${this.base}/messages/${userId}`, { body }); }
}
