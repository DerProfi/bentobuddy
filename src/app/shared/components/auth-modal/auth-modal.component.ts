import { Component, EventEmitter, Output, AfterViewInit, ViewChild, ElementRef, Inject, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Auth } from '@angular/fire/auth'; // Modular Firebase Auth
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth-modal.component.html',
  styleUrls: ['./auth-modal.component.scss']
})
export class AuthModalComponent implements AfterViewInit {
  @Output() closeModal = new EventEmitter<void>();
  @ViewChild('firebaseUiContainer', { static: false }) container?: ElementRef;

  private auth = inject(Auth);
  private router = inject(Router);

  isBrowser = false;
  ui: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  async ngAfterViewInit() {
    if (!this.isBrowser || !this.container) return;

    const firebaseuiModule = await import('firebaseui');
    const { EmailAuthProvider, GoogleAuthProvider } = await import('firebase/auth');

    if (!this.ui) {
      this.ui = new firebaseuiModule.auth.AuthUI(this.auth);
    }

    this.ui.start(this.container.nativeElement, {
      signInOptions: [
        GoogleAuthProvider.PROVIDER_ID,
        EmailAuthProvider.PROVIDER_ID,
      ],
      signInSuccessUrl: '', // 🚫 kein redirect durch FirebaseUI
      credentialHelper: firebaseuiModule.auth.CredentialHelper.NONE,
      callbacks: {
        signInSuccessWithAuthResult: () => {
          this.close();
          // 👉 Router-Redirect nach erfolgreichem Login
          this.router.navigateByUrl('/dashboard');
          return false; // 🚫 kein redirect durch FirebaseUI
        }
      }
    });
  }

  close() {
    this.ui?.reset();
    this.closeModal.emit();
  }
}
