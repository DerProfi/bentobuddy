import {Component, signal} from '@angular/core';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import {ButtonComponent} from '../../shared/components/button/button.component';


@Component({
  selector: 'app-shopping-list',
  standalone: true,
  templateUrl: './shopping-list.component.html',
  imports: [
    ModalComponent,
    ButtonComponent
  ],
  styleUrls: ['./shopping-list.component.scss']
})
export class ShoppingListComponent {
  public test: string = 'Test String';
  showModal = signal(false);

  openModal() {
    console.log('Modal öffnen');
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }
  testClick() {
    console.log('Test Button Click');
  }
}
