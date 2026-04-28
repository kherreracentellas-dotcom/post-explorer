import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostListComponent } from './post-list/post-list.component';
import { PostDetailComponent } from './post-detail/post-detail.component';
import { PostCreateComponent } from './post-create/post-create.component';

@NgModule({
  declarations: [
    PostListComponent,
    PostDetailComponent,
    PostCreateComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    PostListComponent,
    PostDetailComponent,
    PostCreateComponent
  ]
})
export class FeaturesModule { }
