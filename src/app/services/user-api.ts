import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";


export interface User {
    id?: number;
    name:string;
    email:string;
    role:string;
}

@Injectable({
  providedIn: 'root'
})

export class UserApi {
   private apiUrl = 'https://home-tuition-finder-production.up.railway.app/api/users';

   constructor (private http: HttpClient){}

   getUsers(): Observable < User[]> {
    return this.http.get<User[]>(this.apiUrl);
   }

   registerUser (user: User & {password:string}): Observable<User> {
    return this.http.post<User>(this.apiUrl, user)
   }
}