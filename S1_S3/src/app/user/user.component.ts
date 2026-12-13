import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from './user.model';
import { CardComponent } from '../shared/card/card.component';
import { SharedModule } from '../shared/shared.module';

@Component({
  imports: [SharedModule],
  selector: 'app-user',
  styleUrl: './user.component.css',
  templateUrl: './user.component.html',
})
export class UserComponent {

  @Input({ required: true }) user!: User;
  @Input({ required: true }) selected!: boolean;
  @Output() selectUser = new EventEmitter<User>();

  get imagePath() {
    return 'users/' + this.user.avatar;
  }

  onClicked() {
    this.selectUser.emit(this.user);
  }
}
