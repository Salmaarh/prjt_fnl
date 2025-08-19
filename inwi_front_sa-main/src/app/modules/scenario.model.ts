export interface Scenario {
id: number;
services: any;
status: any;
type: string|string[]|Set<string>|{ [klass: string]: any; }|null|undefined;
description: any;
  name: string;
  serviceKey: string;
  steps: string[];
}
