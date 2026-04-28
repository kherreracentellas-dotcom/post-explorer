import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-list',
  standalone: false,
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css'
})
export class PostListComponent {
  @Input() posts: Post[] = [];
  @Output() postSelected = new EventEmitter<Post>();

  selectedPostId: number | null = null;

  /** Emite el post seleccionado al componente padre */
  selectPost(post: Post): void {
    this.selectedPostId = post.id;
    this.postSelected.emit(post);
  }
}
