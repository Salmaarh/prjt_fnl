import { Component, OnInit } from '@angular/core';
import { User } from '../modules/user.model';
import { UserService } from '../services/services/user.service';

@Component({
  selector: 'app-user-interface',
  templateUrl: './userinterface.component.html',
  styleUrls: ['./userinterface.component.css'],
})
 export class UserinterfaceComponent implements OnInit {
userForm: any;
searchUsers() {
throw new Error('Method not implemented.');
}
paginatedUsers: any;
searchTerm: any;
previousPage() {
throw new Error('Method not implemented.');
}
nextPage() {
throw new Error('Method not implemented.');
}
  
  users: User[] = [];
  showAddUserModal = false;
  showEditUserModal = false;
  showDeleteConfirmModal = false;
  isLoading = false;
  userToDelete: User | null = null;
  
  newUser = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    authorities: [{ name: 'ROLE_USER' }]
  };

  editUser = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    authorities: [{ name: 'ROLE_USER' }]
  };
currentPage: any;
totalPages: any;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading users', err);
        this.isLoading = false;
      }
    });
  }

  openAddUserModal(): void {
    this.showAddUserModal = true;
  }

  closeAddUserModal(): void {
    this.showAddUserModal = false;
    this.resetNewUser();
  }

  openEditUserModal(user: User): void {
    this.editUser = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      password: '', // Don't populate password for security
      authorities: [...user.authorities] // Create a copy of authorities
    };
    this.showEditUserModal = true;
  }

  closeEditUserModal(): void {
    this.showEditUserModal = false;
    this.resetEditUser();
  }

  openDeleteConfirmModal(user: User): void {
    this.userToDelete = user;
    this.showDeleteConfirmModal = true;
  }

  closeDeleteConfirmModal(): void {
    this.showDeleteConfirmModal = false;
    this.userToDelete = null;
  }

  addUser(): void {
    if (this.isValidUser()) {
      this.isLoading = true;
      this.userService.registerUser(this.newUser).subscribe({
        next: () => {
          this.showAddUserModal = false;
          this.loadUsers();
          this.resetNewUser();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error adding user', err);
          this.isLoading = false;
        }
      });
    }
  }

  updateUser(): void {
    if (this.isValidEditUser() && this.editUser.id > 0) {
      this.isLoading = true;
      this.userService.updateUser(this.editUser.id, this.editUser).subscribe({
        next: () => {
          this.showEditUserModal = false;
          this.loadUsers();
          this.resetEditUser();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error updating user', err);
          this.isLoading = false;
        }
      });
    }
  }

  deleteUser(): void {
    if (this.userToDelete && this.userToDelete.id) {
      this.isLoading = true;
      this.userService.deleteUser(this.userToDelete.id).subscribe({
        next: () => {
          this.showDeleteConfirmModal = false;
          this.loadUsers();
          this.userToDelete = null;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error deleting user', err);
          this.isLoading = false;
        }
      });
    }
  }

  private resetNewUser(): void {
    this.newUser = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      authorities: [{ name: 'ROLE_USER' }]
    };
  }

  private resetEditUser(): void {
    this.editUser = {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      authorities: [{ name: 'ROLE_USER' }]
    };
  }

  private isValidUser(): boolean {
    return !!(this.newUser.firstName && 
             this.newUser.lastName && 
             this.newUser.email && 
             this.newUser.password);
  }

  private isValidEditUser(): boolean {
    return !!(this.editUser.firstName && 
             this.editUser.lastName && 
             this.editUser.email);
  }

  // Handle modal backdrop click
  onModalBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeAddUserModal();
    }
  }

  onEditModalBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeEditUserModal();
    }
  }

  onDeleteModalBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeDeleteConfirmModal();
    }
  }
}