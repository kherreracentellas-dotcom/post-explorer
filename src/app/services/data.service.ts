import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { Post } from '../models/post.model';
import { Comment } from '../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  private commentsUrl = 'https://jsonplaceholder.typicode.com/comments';

  constructor(private http: HttpClient) {}

  // obtener todos los posts
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl).pipe(
      catchError((error: any) => {
        console.log('Hubo un error cargando los posts:', error);
        return of([]); // si falla devolvemos arreglo vacio
      })
    );
  }

  // buscar post por su id
  getPostById(id: number): Observable<Post | null> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`).pipe(
      catchError((error: any) => {
        console.log("No se pudo cargar el post " + id);
        return of(null);
      })
    );
  }

  // crear un post nuevo (peticion post)
  createPost(postData: Omit<Post, 'id'>): Observable<Post | null> {
    return this.http.post<Post>(this.apiUrl, postData).pipe(
      catchError((error: any) => {
        console.log('Fallo al crear el post', error);
        return of(null);
      })
    );
  }

  // obtener comentarios usando la url de posts/id/comments
  getCommentsByPostId(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/${postId}/comments`).pipe(
      catchError((error: any) => {
        console.log("error cargando los comentarios");
        return of([]);
      })
    );
  }

  // enviar nuevo comentario
  createComment(commentData: Omit<Comment, 'id'>): Observable<Comment | null> {
    return this.http.post<Comment>(this.commentsUrl, commentData).pipe(
      catchError((error: any) => {
        console.log('error al mandar comentario', error);
        return of(null);
      })
    );
  }
}
