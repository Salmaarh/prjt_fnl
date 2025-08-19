import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/services/auth.service';
import { TokenstorageService } from '../services/services/tokenstorage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css'], // corrigé
  host: { ngSkipHydration: '' }
})
export class AuthComponent {

  isLoggedIn = false;
  isLoginFailed = false;
  errorMessage = '';
  userLoggedIn = '';

  form: FormGroup;

  constructor(
    private authService: AuthService,
    private tokenStorage: TokenstorageService,
    private router: Router
  ) {
    this.form = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    });
  }

  // Getter pratique pour accéder aux champs du formulaire dans le template
  get f() {
    return this.form.controls;
  }

  submit(): void {
    if (this.form.valid) {
      // Utilisation de `|| ''` pour éviter undefined/null
      const username: string = this.form.get('username')?.value || '';
      const password: string = this.form.get('password')?.value || '';

      this.authService.login(username, password).subscribe({
        next: (data) => {
          // Sauvegarde du token et infos utilisateur
          this.tokenStorage.saveToken(data);
          console.log('Token saved:', data.token);

          this.isLoginFailed = false;
          this.isLoggedIn = true;
          this.userLoggedIn = this.tokenStorage.getUsername() || '';
          console.log('User logged in:', this.userLoggedIn);

          // Redirection vers le dashboard après connexion réussie
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          // Gestion des erreurs de login
          this.errorMessage = err.error?.message || 'Erreur lors de la connexion';
          this.isLoginFailed = true;
          console.error('Erreur login', err);
        }
      });
    } else {
      // Optionnel : afficher un message si formulaire invalide
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      this.isLoginFailed = true;
    }
  }
}
