import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Script {
  id: number;
  name: string;
  description: string;
  createdAt: Date;
}

@Component({
  selector: 'app-scripts',
  templateUrl: './scripts.component.html'
})
export class ScriptsComponent implements AfterViewInit {
  scripts: Script[] = [
    {
      id: 1,
      name: 'Vérification de connexion',
      description: 'Teste si l’utilisateur peut se connecter correctement avec des identifiants valides.',
      createdAt: new Date('2025-01-10T10:00:00')
    },
    {
      id: 2,
      name: 'Test d’ajout d’abonné',
      description: 'Automatise le scénario d’ajout d’un nouvel abonné avec tous les paramètres requis.',
      createdAt: new Date('2025-02-15T14:30:00')
    },
    {
      id: 3,
      name: 'Validation du solde',
      description: 'Vérifie que le solde du compte est mis à jour après une recharge ou un paiement.',
      createdAt: new Date('2025-03-20T09:45:00')
    },
    {
      id: 4,
      name: 'Test désactivation abonnement',
      description: 'Exécute la procédure de désactivation d’un abonnement et vérifie les notifications associées.',
      createdAt: new Date('2025-04-05T11:20:00')
    }
  ];
  
  currentScript: Script = this.initScript();
  editing: boolean = false;
  searchTerm: string = '';

  private scriptModal: any;
  private bootstrap: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.bootstrap = await import('bootstrap/dist/js/bootstrap.bundle.min.js');
      const modalEl = document.getElementById('scriptModal');
      if (modalEl) {
        this.scriptModal = new this.bootstrap.Modal(modalEl, {
          backdrop: 'static',
          keyboard: false
        });
      }
    }
  }

  initScript(): Script {
    return {
      id: 0,
      name: '',
      description: '',
      createdAt: new Date()
    };
  }

  openAddModal() {
    this.currentScript = this.initScript();
    this.editing = false;
    if (this.scriptModal) this.scriptModal.show();
  }

  editScript(script: Script) {
    this.currentScript = {
      ...script,
      createdAt: new Date(script.createdAt)
    };
    this.editing = true;
    if (this.scriptModal) this.scriptModal.show();
  }

  saveScript() {
    if (!this.currentScript.name.trim() || !this.currentScript.description.trim()) {
      alert('Merci de remplir tous les champs.');
      return;
    }

    if (this.editing) {
      const index = this.scripts.findIndex(s => s.id === this.currentScript.id);
      if (index > -1) {
        this.scripts[index] = { ...this.currentScript };
      }
    } else {
      this.currentScript.id = Date.now();
      this.currentScript.createdAt = new Date();
      this.scripts.push({ ...this.currentScript });
    }

    if (this.scriptModal) this.scriptModal.hide();
  }

  deleteScript(script: Script) {
    if (confirm(`Voulez-vous vraiment supprimer le script "${script.name}" ?`)) {
      this.scripts = this.scripts.filter(s => s.id !== script.id);
    }
  }

  filteredScripts(): Script[] {
    const term = this.searchTerm.toLowerCase();
    return this.scripts.filter(script =>
      script.name.toLowerCase().includes(term)
    );
  }
}
