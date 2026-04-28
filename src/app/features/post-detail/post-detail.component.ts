import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Post } from '../../models/post.model';
import { Comment } from '../../models/comment.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-post-detail',
  standalone: false,
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.css'
})
export class PostDetailComponent implements OnChanges {
  @Input() post: Post | null = null;
  comments: Comment[] = [];
  
  newCommentName: string = '';
  newCommentBody: string = '';
  isSubmittingComment = false;

  constructor(private dataService: DataService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['post'] && this.post) {
      this.loadComments(this.post.id);
    }
  }

  loadComments(postId: number): void {
    this.dataService.getCommentsByPostId(postId).subscribe(comments => {
      this.comments = comments;
    });
  }

  addComment(): void {
    if (this.post && this.newCommentName.trim() && this.newCommentBody.trim()) {
      this.isSubmittingComment = true;
      const newCommentData = {
        postId: this.post.id,
        name: this.newCommentName,
        email: 'nuevo.usuario@example.com',
        body: this.newCommentBody
      };

      this.dataService.createComment(newCommentData).subscribe(newComment => {
        if (newComment) {
          // agregamos el comentario a la lista para que se vea sin recargar
          this.comments.push(newComment);
          
          // limpiamos los campos
          this.newCommentName = '';
          this.newCommentBody = '';
        }
        this.isSubmittingComment = false;
      });
    }
  }
}
