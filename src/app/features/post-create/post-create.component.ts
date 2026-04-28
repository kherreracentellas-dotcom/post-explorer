import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-post-create',
  standalone: false,
  templateUrl: './post-create.component.html',
  styleUrl: './post-create.component.css'
})
export class PostCreateComponent {
  @Output() postCreated = new EventEmitter<{title: string, body: string, userId: number, userName?: string}>();

  title: string = '';
  body: string = '';
  userName: string = '';
  isSubmitting = false;

  onSubmit() {
    if (this.title.trim() && this.body.trim() && this.userName.trim()) {
      this.isSubmitting = true;
      this.postCreated.emit({
        title: this.title,
        body: this.body,
        userId: 101, // ID simulado
        userName: this.userName
      });
      
      // Limpiar formulario tras emitir
      setTimeout(() => {
        this.title = '';
        this.body = '';
        this.userName = '';
        this.isSubmitting = false;
      }, 500); // Simulamos retraso
    }
  }
}
