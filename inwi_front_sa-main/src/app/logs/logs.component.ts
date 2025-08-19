import { Component } from '@angular/core';
import { LogEntry } from '../modules/log-entry.model';

@Component({
  selector: 'app-logs',
  templateUrl: './logs.component.html',
})
export class LogsComponent {
  logs: LogEntry[] = [
    {
      id: 1,
      timestamp: new Date(),
      level: 'INFO',
      message: 'Application démarrée avec succès.',
      source: 'AppComponent',
      user: 'admin'
    },
    {
      id: 2,
      timestamp: new Date(),
      level: 'ERROR',
      message: 'Échec de connexion à la base de données.',
      source: 'DatabaseService',
      details: 'Timeout error at connect()',
      user: 'system'
    }
  ];
}

