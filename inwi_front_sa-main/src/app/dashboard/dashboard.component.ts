import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  constructor(private router: Router) {}

  // Redirection vers une route
  navigateTo(route: string) {
    this.router.navigate(['/' + route]);
  }

  // Redirection vers la gestion des utilisateurs
  goToUsers() {
    this.router.navigate(['/list-team']);
  }

  // Télécharger le guide
  downloadGuide() {
    const link = document.createElement('a');
    link.href = '/assets/Guide-informatif.docx';
    link.download = 'Guide-INFORMATIF.docx';
    link.click();
  }

  // Placeholder fonctions header
  refreshData() {
    console.log('Données actualisées');
    // ici tu peux appeler ton service pour recharger les stats
  }

  showProfile() {
    console.log('Afficher le profil');
    // ici tu peux ouvrir un modal ou une page de profil
  }
}
