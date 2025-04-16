import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatTableDataSource } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import {UserService} from "../services/user.service";

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl:'./users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit{
  users!: any;
  ngOnInit() {
    this.getUsers();
}
constructor(private userService:UserService) {
}
  handleDelete(user: any) {
  let v= confirm("Are you sure do you want to delete ?");
  if (v){
this.userService.deleteUser(user).subscribe({
  next:value => {this.getUsers();
  },
  error:err => {console.log(err)}
})
  }

  }
  getUsers(){
    this.userService.getAllUsers().subscribe({
      next:resp => {
        this.users=resp;
      },
      error:err => {
        console.log(err);
      }
    })
  }
}
