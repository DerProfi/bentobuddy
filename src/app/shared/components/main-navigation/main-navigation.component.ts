import { Component, signal } from '@angular/core';
import {AuthModalComponent} from '../auth-modal/auth-modal.component';


@Component({
  selector: 'app-main-navigation',
  standalone: true,
  imports: [AuthModalComponent],
  templateUrl: './main-navigation.component.html',
  styleUrls: ['./main-navigation.component.scss']
})
export class MainNavigationComponent {
  showAuthModal = signal(false);

  openAuthModal() {
    this.showAuthModal.set(true);
  }
  closeAuthModal() {
    this.showAuthModal.set(false);
  }
}
