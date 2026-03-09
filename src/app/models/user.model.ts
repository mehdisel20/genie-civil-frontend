import { Role } from './role.model';

export interface User {
  idUtilisateur: number;
  nom: string;
  prenom: string;
  email: string;
  actif?: boolean;
  dateCreation?: string;
  roles?: Role[];
}

export interface UserCreatePayload {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  roleIds: number[];
}
