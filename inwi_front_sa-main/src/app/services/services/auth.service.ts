import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';
import { AuthResponse } from '../../modules/AuthResponse';
import { Observable } from 'rxjs';

const AUTH_API = 'http://localhost:9090/api/auth/login';
const SIGNUP_API = 'http://localhost:9090/api/users/register';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(AUTH_API, { username, password })
      .pipe(
        tap(response => {
          if (typeof window !== 'undefined' && response.token) {
            // Sauvegarder le token
            localStorage.setItem('jwtToken', response.token);

            // Décoder le token pour récupérer les infos utilisateur
            const tokenPayload = this.decodeToken(response.token);

            // Sauvegarder les infos utiles
            localStorage.setItem('username', username);
            localStorage.setItem('roles', JSON.stringify(tokenPayload.roles || []));
            localStorage.setItem('nom', tokenPayload.nom || '');
            localStorage.setItem('prenom', tokenPayload.prenom || '');
            localStorage.setItem('email', tokenPayload.email || '');
          }
        })
      );
  }

  signup(userData: any): Observable<any> {
    return this.http.post(SIGNUP_API, userData, { responseType: 'text' });
  }

  getCurrentUser(): any {
    if (typeof window !== 'undefined') {
      return {
        nom: localStorage.getItem('nom'),
        prenom: localStorage.getItem('prenom'),
        email: localStorage.getItem('email'),
        username: localStorage.getItem('username'),
        roles: JSON.parse(localStorage.getItem('roles') || '[]')
      };
    }
    return null;
  }

  getUsername(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('username') : null;
  }

  getRoles(): string[] {
    if (typeof window !== 'undefined') {
      const roles = localStorage.getItem('roles');
      return roles ? JSON.parse(roles) : [];
    }
    return [];
  }

  decodeToken(token: string): any {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('JWT does not have 3 parts');
    }
    const decoded = atob(parts[1]);
    return JSON.parse(decoded);
  }

  logout() {
    localStorage.clear(); // supprime toutes les infos de session
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('jwtToken');
  }
}
