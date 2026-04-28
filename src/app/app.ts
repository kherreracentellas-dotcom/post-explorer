import { Component, OnInit } from '@angular/core';
import { Post } from './models/post.model';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  posts: Post[] = [];
  selectedPost: Post | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getPosts().subscribe(posts => {
      this.posts = posts.slice(0, 20); // Tomar solo los primeros 20 para el ejemplo
    });
  }

  onPostSelected(post: Post): void {
    this.selectedPost = post;
  }

  onPostCreated(postData: {title: string, body: string, userId: number, userName?: string}): void {
    this.dataService.createPost(postData).subscribe((newPost: any) => {
      if (newPost) {
        // le guardamos el nombre inventado al post que nos devuelve la api
        newPost.userName = postData.userName;
        
        // jsonplaceholder nos devuelve el id 101, asi que lo ponemos al principio del arreglo
        this.posts.unshift(newPost);
        
        // y lo seleccionamos para que se vea en el detalle
        this.selectedPost = newPost;
      }
    });
  }
}
