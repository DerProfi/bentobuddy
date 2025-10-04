import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MainNavigationComponent} from './shared/components/main-navigation/main-navigation.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainNavigationComponent],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']  // <- Korrektur hier!
})
export class AppComponent {
  protected readonly title = signal('bentobuddy');

}
