export interface Authority {
  id: number;
  name: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  passwordExpirationDate: string;
  firstName: string;
  lastName: string;
  authorities: Authority[];
}
