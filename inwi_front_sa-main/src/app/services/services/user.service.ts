import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../modules/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:9090/api/users';

  constructor(private http: HttpClient) {}
  private baseUrl = 'http://localhost:9090/api';

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }
  registerUser(user: any): Observable<any> {
  const url = 'http://localhost:9090/api/users/register';
  return this.http.post(url, user);
}
// Add this new method for updating users
  updateUser(id: number, user: any): Observable<any> {
    // Remove password from request if it's empty (to keep current password)
    const updateData = { ...user };
    if (!updateData.password || updateData.password.trim() === '') {
      delete updateData.password;
    }
    
    return this.http.put(`${this.baseUrl}/users/${id}`, updateData);
  }
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/users/${id}`);
  }
}
