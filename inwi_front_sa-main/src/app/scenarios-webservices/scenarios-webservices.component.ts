import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-scenarios-webservices',
  templateUrl: './scenarios-webservices.component.html',
  styleUrls: ['./scenarios-webservices.component.css']
})
export class ScenariosWebservicesComponent implements OnInit {
  scenarioForm!: FormGroup;
  scenarioList: any[] = [];

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.scenarioForm = this.fb.group({
      name: ['', Validators.required],
      steps: this.fb.array([])
    });

    this.addStep(); // Ajouter une première étape vide
  }

  // Raccourci pour accéder aux étapes
  get steps(): FormArray {
    return this.scenarioForm.get('steps') as FormArray;
  }

  // Ajouter une nouvelle étape
  addStep(): void {
    const step = this.fb.group({
      webService: ['CreateSubscriber', Validators.required],
      msisdn: ['', [Validators.required, Validators.pattern('^[0-9]{10,15}$')]],
      amount: ['']
    });
    this.steps.push(step);
  }

  // Supprimer une étape par son index
  removeStep(index: number): void {
    if (this.steps.length > 1) {
      this.steps.removeAt(index);
    }
  }

  // Soumettre le scénario
  submitScenario(): void {
    if (this.scenarioForm.invalid) {
      this.scenarioForm.markAllAsTouched();
      alert('Veuillez remplir correctement le formulaire.');
      return;
    }

    const scenarioData = this.scenarioForm.value;
    console.log('✅ Scénario soumis :', scenarioData);

    this.http.post('/api/scenarios/execute', scenarioData).subscribe({
      next: () => {
        alert('Scénario exécuté avec succès ✅');
        this.resetForm();
      },
      error: (err) => {
        console.error(err);
        alert('❌ Une erreur est survenue lors de l’exécution du scénario.');
      }
    });
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    this.scenarioForm.reset();
    this.steps.clear();
    this.addStep();
  }

  // Utilitaire : accès direct à un champ d’une étape
  getStepControl(index: number, field: string): AbstractControl {
    return (this.steps.at(index) as FormGroup).get(field)!;
  }
}
