import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient) {
  }

  getAllUsers(){
    return this.http.get('http://localhost:8080/employees');
  }
  deleteUser(user:any):Observable<any>{
return this.http.delete('http://localhost:8080/employees/'+user.id);
  }
}
