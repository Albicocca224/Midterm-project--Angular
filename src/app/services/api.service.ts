import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';


export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
}


@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'https://jsonplaceholder.typicode.com/users';


  constructor(private http: HttpClient) {}


// Fetch all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.base).pipe(
      catchError(err => {
        console.error('getUsers error', err);
// return empty array on error so UI can handle it gracefully
        return of([]);
      })
    );
  }


// Search users locally by name or username; returns Observable<User[]>
  searchUsers(term: string): Observable<User[]> {
    if (!term.trim()) {
      return this.getUsers();
    }
// fetch all and filter client-side for simplicity (could be server-side with query params)
    return this.getUsers().pipe(
      map(users => users.filter(u =>
        u.name.toLowerCase().includes(term.toLowerCase()) ||
        u.username.toLowerCase().includes(term.toLowerCase())
      )),
      catchError(err => {
        console.error('searchUsers error', err);
        return of([]);
      })
    );
  }
}
