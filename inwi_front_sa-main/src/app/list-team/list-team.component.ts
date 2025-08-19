import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/services/user.service';
import { User } from '../modules/user.model';

interface TeamMember {
  id: number;
  username?: string;
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  passwordExpirationDate?: string;
  authorities: { id: number; name: string }[];
  role: 'Admin' | 'User';
}

interface Equipe {
  name: string;
  description: string;
  members: string[];
}

@Component({
  selector: 'app-list-team',
  templateUrl: './list-team.component.html',
  styleUrls: ['./list-team.component.scss']
})
export class ListTeamComponent implements OnInit {
  // Team management
  teamMembers: TeamMember[] = [];

  // Form fields
  newMemberFirstName = '';
  newMemberLastName = '';
  newMemberEmail = '';
  newMemberPassword = '';
  newMemberRole: 'Admin' | 'User' = 'User';

  // Edit mode
  editingMember: TeamMember | null = null;
  editingIndex = -1;

  // UI state
  isLoading = false;

  // Teams
  equipes: Equipe[] = [];
  searchTerm = '';
  showModal = false;
  editing = false;
  currentEquipe: Equipe = { name: '', description: '', members: [] };
  membersInput = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (users: User[]) => {
        this.teamMembers = users.map(user => ({
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          authorities: user.authorities,
          role: this.getUserRole(user.authorities)
        }));
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        alert('Erreur lors du chargement des utilisateurs');
        this.isLoading = false;
      }
    });
  }

  getUserRole(authorities: { name: string }[]): 'Admin' | 'User' {
    return authorities.some(auth => auth.name === 'ROLE_ADMIN') ? 'Admin' : 'User';
  }

  addMember() {
    if (!this.validateMemberForm()) return;

    const newUser = {
      firstName: this.formatName(this.newMemberFirstName),
      lastName: this.formatName(this.newMemberLastName),
      email: this.newMemberEmail.toLowerCase(),
      password: this.newMemberPassword,
      authorities: [
        { name: this.newMemberRole === 'Admin' ? 'ROLE_ADMIN' : 'ROLE_USER' }
      ]
    };

    this.isLoading = true;
    this.userService.registerUser(newUser).subscribe({
      next: () => {
        this.loadUsers();
        this.resetForm();
        alert('Utilisateur ajouté avec succès');
      },
      error: (error) => {
        console.error('Error registering user:', error);
        alert('Erreur lors de l\'ajout de l\'utilisateur');
        this.isLoading = false;
      }
    });
  }

  editMember(member: TeamMember) {
    this.editingMember = { ...member };
    this.editingIndex = this.teamMembers.findIndex(m => m.id === member.id);

    this.newMemberFirstName = member.firstName;
    this.newMemberLastName = member.lastName;
    this.newMemberEmail = member.email;
    this.newMemberPassword = ''; // Don't prefill password
    this.newMemberRole = member.role;
  }

  saveEditedMember() {
    if (!this.validateMemberForm(true) || !this.editingMember) return;

    const updatedUser: any = {
      firstName: this.formatName(this.newMemberFirstName),
      lastName: this.formatName(this.newMemberLastName),
      email: this.newMemberEmail.toLowerCase(),
      authorities: [
        { name: this.newMemberRole === 'Admin' ? 'ROLE_ADMIN' : 'ROLE_USER' }
      ]
    };

    if (this.newMemberPassword.trim() !== '') {
      updatedUser.password = this.newMemberPassword;
    }

    this.isLoading = true;
    this.userService.updateUser(this.editingMember.id, updatedUser).subscribe({
      next: () => {
        this.loadUsers();
        this.cancelEdit();
        alert('Utilisateur modifié avec succès');
      },
      error: (error) => {
        console.error('Error updating user:', error);
        alert('Erreur lors de la modification de l\'utilisateur');
        this.isLoading = false;
      }
    });
  }

  cancelEdit() {
    this.editingMember = null;
    this.editingIndex = -1;
    this.resetForm();
  }

  deleteMember(member: TeamMember) {
    const confirmDelete = confirm(`Êtes-vous sûr de vouloir supprimer ${member.firstName} ${member.lastName} ?`);
    if (!confirmDelete) return;

    this.isLoading = true;
    this.userService.deleteUser(member.id).subscribe({
      next: () => {
        this.loadUsers();
        alert('Utilisateur supprimé avec succès');
      },
      error: (error) => {
        console.error('Error deleting user:', error);
        alert('Erreur lors de la suppression de l\'utilisateur');
        this.isLoading = false;
      }
    });
  }

  validateMemberForm(isEdit = false): boolean {
    const firstName = this.newMemberFirstName.trim();
    const lastName = this.newMemberLastName.trim();
    const email = this.newMemberEmail.trim();
    const password = this.newMemberPassword.trim();

    if (firstName.length < 2) {
      alert('Le prénom doit contenir au moins 2 caractères.');
      return false;
    }

    if (lastName.length < 2) {
      alert('Le nom doit contenir au moins 2 caractères.');
      return false;
    }

    if (!this.isValidEmail(email)) {
      alert('Veuillez entrer une adresse email valide.');
      return false;
    }

    if (!isEdit && password.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères.');
      return false;
    }

    return true;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  formatName(name: string): string {
    return name.trim().charAt(0).toUpperCase() + name.trim().slice(1).toLowerCase();
  }

  resetForm() {
    this.newMemberFirstName = '';
    this.newMemberLastName = '';
    this.newMemberEmail = '';
    this.newMemberPassword = '';
    this.newMemberRole = 'User';
  }

  isEditing(): boolean {
    return this.editingMember !== null;
  }

  // Teams Section Below

  filteredEquipes(): Equipe[] {
    if (!this.searchTerm) return this.equipes;

    const term = this.searchTerm.toLowerCase();
    return this.equipes.filter(e =>
      e.name.toLowerCase().includes(term) ||
      e.description.toLowerCase().includes(term) ||
      e.members.some(m => m.toLowerCase().includes(term))
    );
  }
  // Gestion du modal
  openAddModal() {
    this.showModal = true;
    this.editing = false;
    this.currentEquipe = { name: '', description: '', members: [] };
    this.membersInput = '';
  }

  editEquipe(equipe: Equipe) {
    this.showModal = true;
    this.editing = true;
    this.currentEquipe = { ...equipe };
    this.membersInput = equipe.members.join(', ');
  }

  closeModal() {
    this.showModal = false;
  }

  // Supprimer une équipe
  deleteEquipe(equipe: Equipe) {
    const confirmation = confirm(`Êtes-vous sûr de vouloir supprimer l'équipe ${equipe.name} ?`);
    if (confirmation) {
      this.equipes = this.equipes.filter(e => e.name !== equipe.name);
    }
  }

  // Sauvegarder une équipe
  saveEquipe() {
    // Validation
    if (!this.currentEquipe.name.trim()) {
      alert('Le nom de l\'équipe est obligatoire');
      return;
    }

    // Convertir la chaîne de membres en tableau
    this.currentEquipe.members = this.membersInput
      .split(',')
      .map(m => m.trim())
      .filter(m => m.length > 0);

    if (this.editing) {
      // Mettre à jour l'équipe existante
      const index = this.equipes.findIndex(e => e.name === this.currentEquipe.name);
      if (index !== -1) {
        this.equipes[index] = { ...this.currentEquipe };
      }
    } else {
      // Vérifier si l'équipe existe déjà
      if (this.equipes.some(e => e.name === this.currentEquipe.name)) {
        alert('Une équipe avec ce nom existe déjà');
        return;
      }
      
      // Ajouter une nouvelle équipe
      this.equipes.push({ ...this.currentEquipe });
    }

    this.closeModal();
  }
}