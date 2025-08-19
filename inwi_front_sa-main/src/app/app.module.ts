import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http'; 
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

// Components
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
import { TsComponent } from './ts/ts.component';
import { EspaceMessagerieComponent } from './espace-messagerie/espace-messagerie.component';
import { ScriptsComponent } from './scripts/scripts.component';
import { TestExecutionComponent } from './test-execution/test-execution.component';
import { ListTeamComponent } from './list-team/list-team.component';
import { FileComponent } from './file/file.component';

@NgModule({
  declarations: [
    AppComponent,
    AuthComponent,
    DashboardComponent,
    UserinterfaceComponent,
    WebservicesComponent,
    ExecutionTestsComponent,
    HistoriqueComponent,
    RapportsComponent,
    LogsComponent,
    ProfileComponent,
    NavbarComponent,
    ScenariosWebservicesComponent,
    SidebarComponent,
    TsComponent,
    EspaceMessagerieComponent,
    ScriptsComponent,
    TestExecutionComponent,
    ListTeamComponent,
    FileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    NgbModule,
    HttpClientModule // ← Tu peux le laisser
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
