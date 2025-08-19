import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import des composants
import { AuthComponent } from './auth/auth.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserinterfaceComponent } from './userinterface/userinterface.component';
import { WebservicesComponent } from './webservice/webservice.component';
import { ExecutionTestsComponent } from './execution-tests/execution-tests.component';
import { HistoriqueComponent } from './historique/historique.component';
import { RapportsComponent } from './rapports/rapports.component';
import { LogsComponent } from './logs/logs.component';
import { ProfileComponent } from './profile/profile.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ScenariosWebservicesComponent } from './scenarios-webservices/scenarios-webservices.component'; 
import { SidebarComponent } from './sidebar/sidebar.component';
import { EspaceMessagerieComponent } from './espace-messagerie/espace-messagerie.component';
import { ScriptsComponent } from './scripts/scripts.component';
import { TestExecutionComponent } from './test-execution/test-execution.component';
import { ListTeamComponent } from './list-team/list-team.component';

const routes: Routes = [
  { path: '', redirectTo: '/auth', pathMatch: 'full' },
  { path: 'auth', component: AuthComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'userinterface', component: UserinterfaceComponent },
  { path: 'webservices', component: WebservicesComponent },
  { path: 'tests', component: ExecutionTestsComponent },
  { path: 'historique', component: HistoriqueComponent },
  { path: 'rapports', component: RapportsComponent },
  { path: 'logs', component: LogsComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'scenarios-webservices', component: ScenariosWebservicesComponent }, // 
  { path: 'espace-messagerie', component: EspaceMessagerieComponent },
  { path: 'scripts', component: ScriptsComponent },
  { path: 'sidebar', component: SidebarComponent },
  { path: 'test-execution', component: TestExecutionComponent },
  { path: 'list-team', component: ListTeamComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    onSameUrlNavigation: 'reload'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
