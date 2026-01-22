import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { GenericConfirmationModalComponent } from '../../components/generic-confirmation-modal/generic-confirmation-modal.component';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snakbar.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    TableModule,
    CardModule,
    InputTextModule,
    ButtonModule,
    DialogModule,
    GenericConfirmationModalComponent,
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  loading: boolean = false;
  searchTerm: string = '';
  showIdentityCardDialog: boolean = false;
  identityCardImage: string | null = null;
  selectedUserName: string = '';
  loadingIdentityCard: boolean = false;

  showDeleteModal: boolean = false;
  userToDelete: number | null = null;
  deleteLoading: boolean = false;

  constructor(
    private userService: UserService,
    private snackbarService: SnackbarService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  async loadUsers(): Promise<void> {
    this.loading = true;
    try {
      this.users = await this.userService.getAllUsers();
    } catch (error) {
      this.snackbarService.genericError('Failed to load users');
      this.users = [];
    } finally {
      this.loading = false;
    }
  }

  get filteredUsers(): User[] {
    if (!this.searchTerm.trim()) {
      return this.users;
    }
    const term = this.searchTerm.toLowerCase().trim();
    return this.users.filter(
      (user) =>
        user.username.toLowerCase().includes(term) ||
        user.fullName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.phoneNumber.toLowerCase().includes(term)
    );
  }

  async approveUser(userId: number): Promise<void> {
    try {
      const response = await this.userService.approveUser(userId);
      if (response.success) {
        this.snackbarService.success('User account activated successfully');
        await this.loadUsers();
      } else {
        this.snackbarService.genericError('Failed to activate user account');
      }
    } catch (error) {
      this.snackbarService.genericError('Failed to activate user account');
    }
  }

  async viewIdentityCard(userId: number, userName: string): Promise<void> {
    this.loadingIdentityCard = true;
    this.showIdentityCardDialog = true;
    this.selectedUserName = userName;
    this.identityCardImage = null;

    try {
      this.identityCardImage = await this.userService.getUserIdentityCard(userId);
    } catch (error) {
      this.snackbarService.genericError('Failed to load identity card');
      this.closeIdentityCardDialog();
    } finally {
      this.loadingIdentityCard = false;
    }
  }

  closeIdentityCardDialog(): void {
    this.showIdentityCardDialog = false;
    this.identityCardImage = null;
    this.selectedUserName = '';
  }

  openDeleteModal(userId: number): void {
    this.userToDelete = userId;
    this.showDeleteModal = true;
  }

  onDeleteConfirm(): void {
    if (this.userToDelete !== null) {
      this.deleteUser(this.userToDelete);
    }
  }

  onDeleteCancel(): void {
    this.showDeleteModal = false;
    this.userToDelete = null;
  }

  async deleteUser(userId: number): Promise<void> {
    this.deleteLoading = true;
    try {
      await this.userService.deleteUser(userId);
      this.snackbarService.success('User deleted successfully');
      this.showDeleteModal = false;
      this.userToDelete = null;
      await this.loadUsers();
    } catch (error) {
      this.snackbarService.genericError('Failed to delete user');
    } finally {
      this.deleteLoading = false;
    }
  }
}
