export interface LogEntry {
  id: number;
  timestamp: Date;
  level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL';
  message: string;
  source?: string;
  details?: string;
  user?: string;
}
