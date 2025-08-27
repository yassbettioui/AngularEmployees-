import {Component, OnInit} from '@angular/core';
import { NgForOf , NgIf  } from '@angular/common';

import {UserService} from "../services/user.service";
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-users',
    imports: [NgForOf,NgIf ,FormsModule ],
    standalone:true,
    templateUrl: './users.component.html',
    styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit{
  users:any;
  searchText = '';

  newUser = { id: null, name: '', email: '', subscribed: false };
  isEditing = false;

  currentPage = 1;
  itemsPerPage = 10;


  ngOnInit() {
    this.getUsers();
}
constructor(private userService:UserService) {
}
  get filteredUsers() {
    return this.users?.filter((user: any) =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  handleDelete(user: any):void{
    let v = confirm("Are you sure you want to delete?");
    if (v) {
      this.userService.deleteUser(user).subscribe({
        next: value => {
          // Rafraîchir la liste des utilisateurs après suppression
          console.log("btn appuyé")
          this.getUsers();  // Recharger la liste depuis le backend
        },
        error: err => {
          console.log(err);
        }
      });
    }
  }

  getUsers() {
    this.userService.getAllUsers().subscribe({
      next: value => {
        this.users = value;
      },
      error: err => {
        console.log(err)
      },
    });
}

  editUser(user: any) {
    this.newUser = { ...user }; // Crée une copie pour ne pas lier directement
    this.isEditing = true;
  }

  updateUser() {
    const userToSend = {
      ...this.newUser,
      subscribed: this.newUser.subscribed ? 1 : 0 // ou 'true'/'false' en string
    };
    console.log("Données envoyées :", userToSend);
    this.userService.updateUser(userToSend).subscribe({
      next: () => {
        this.getUsers();
        this.resetForm();
      },
      error: (err) => console.error(err)
    });
  }
  addUser() {
    this.userService.addUser(this.newUser).subscribe({
      next: () => {
        this.getUsers();
        this.resetForm();
      },
      error: (err) => console.error(err)
    });
  }
  resetForm() {
    this.newUser = { id: null, name: '', email: '', subscribed: false };
    this.isEditing = false;
  }

  get paginatedUsers() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredUsers.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.filteredUsers.length / this.itemsPerPage);
  }
}
