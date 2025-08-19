import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WebService } from '../modules/web-service.model';
import { Scenario } from '../modules/scenario.model';
import { TestExecutionResult } from '../modules/test-execution-result.model';

@Injectable({
  providedIn: 'root'
})
export class TestExecutionService {
  executeScenario: any;
  createScenario: any;
  deleteScenario: any;
  getAllScenarios() {
    throw new Error('Method not implemented.');
  }
  private apiUrl = 'http://localhost:9090/api'; // à adapter si nécessaire

  constructor(private http: HttpClient) {}

  // ✅ Récupérer la liste des WebServices
  getWebServices(): Observable<WebService[]> {
    return this.http.get<WebService[]>(`${this.apiUrl}/webservices`);
  }

  // ✅ Récupérer tous les scénarios
  getScenarios(): Observable<Scenario[]> {
    return this.http.get<Scenario[]>(`${this.apiUrl}/scenarios`);
  }

  // ✅ Récupérer les scénarios pour un service donné
  getScenariosByService(serviceKey: string): Observable<Scenario[]> {
    return this.http.get<Scenario[]>(`${this.apiUrl}/scenarios/${serviceKey}`);
  }

  // ✅ Exécuter un WebService
  runWebService(name: string): Observable<TestExecutionResult> {
    return this.http.post<TestExecutionResult>(`${this.apiUrl}/execute/${name}`, {});
  }

  // ✅ Exécuter un Scénario par index
  runScenario(serviceKey: string, index: number): Observable<string> {
    return this.http.post<string>(
      `${this.apiUrl}/scenarios/execute?serviceKey=${serviceKey}&index=${index}`,
      {}
    );
  }
}
