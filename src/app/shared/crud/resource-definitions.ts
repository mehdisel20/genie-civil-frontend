import { ResourceConfig } from './crud.types';

export const usersResource: ResourceConfig = {
  title: 'Utilisateurs',
  route: '/users',
  idKey: 'idUtilisateur',
  supportsDelete: true,
  columns: [
    { key: 'idUtilisateur', label: 'ID' },
    { key: 'nom', label: 'Nom' },
    { key: 'prenom', label: 'Prenom' },
    { key: 'email', label: 'Email' },
    { key: 'actif', label: 'Actif' }
  ],
  fields: [
    { key: 'nom', label: 'Nom', type: 'text', required: true },
    { key: 'prenom', label: 'Prenom', type: 'text', required: true },
    { key: 'email', label: 'Email', type: 'email', required: true },
    { key: 'motDePasse', label: 'Mot de passe', type: 'text', required: true },
    { key: 'roleIds', label: 'IDs des roles (separes par virgule)', type: 'text', required: false }
  ]
};

export const rolesResource: ResourceConfig = {
  title: 'Roles',
  route: '/roles',
  idKey: 'idRole',
  supportsDelete: true,
  columns: [
    { key: 'idRole', label: 'ID' },
    { key: 'nomRole', label: 'Nom role' },
    { key: 'description', label: 'Description' }
  ],
  fields: [
    { key: 'nomRole', label: 'Nom role', type: 'text', required: true },
    { key: 'description', label: 'Description', type: 'text' }
  ]
};

export const clientsResource: ResourceConfig = {
  title: 'Clients',
  route: '/clients',
  idKey: 'idClient',
  supportsDelete: true,
  columns: [
    { key: 'idClient', label: 'ID' },
    { key: 'nomClient', label: 'Nom' },
    { key: 'telephone', label: 'Telephone' },
    { key: 'email', label: 'Email' }
  ],
  fields: [
    { key: 'nomClient', label: 'Nom', type: 'text', required: true },
    { key: 'siret', label: 'SIRET', type: 'text' },
    { key: 'adresse', label: 'Adresse', type: 'text' },
    { key: 'telephone', label: 'Telephone', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' }
  ]
};

export const vehiclesResource: ResourceConfig = {
  title: 'Vehicules',
  route: '/vehicles',
  idKey: 'idVehicule',
  supportsDelete: true,
  columns: [
    { key: 'idVehicule', label: 'ID' },
    { key: 'numeroParc', label: 'Numero parc' },
    { key: 'immatriculation', label: 'Immatriculation' },
    { key: 'etat', label: 'Etat' }
  ],
  fields: [
    { key: 'numeroParc', label: 'Numero parc', type: 'text' },
    { key: 'immatriculation', label: 'Immatriculation', type: 'text', required: true },
    { key: 'etat', label: 'Etat', type: 'text' }
  ]
};

export const materialsResource: ResourceConfig = {
  title: 'Materiels',
  route: '/materials',
  idKey: 'idMateriel',
  supportsDelete: true,
  columns: [
    { key: 'idMateriel', label: 'ID' },
    { key: 'nom', label: 'Nom' },
    { key: 'reference', label: 'Reference' },
    { key: 'etat', label: 'Etat' }
  ],
  fields: [
    { key: 'nom', label: 'Nom', type: 'text', required: true },
    { key: 'reference', label: 'Reference', type: 'text' },
    { key: 'etat', label: 'Etat', type: 'text', required: true }
  ]
};

export const planningResource: ResourceConfig = {
  title: 'Planification',
  route: '/planning',
  idKey: 'idPlanification',
  supportsDelete: true,
  columns: [
    { key: 'idPlanification', label: 'ID' },
    { key: 'idUtilisateur', label: 'ID utilisateur' },
    { key: 'idClient', label: 'ID client' },
    { key: 'idVehicule', label: 'ID vehicule' },
    { key: 'statut', label: 'Statut' }
  ],
  fields: [
    { key: 'idUtilisateur', label: 'ID utilisateur', type: 'number', required: true },
    { key: 'idClient', label: 'ID client', type: 'number', required: true },
    { key: 'idVehicule', label: 'ID vehicule', type: 'number', required: true },
    { key: 'creeParId', label: 'Cree par (ID utilisateur)', type: 'number', required: true },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'statut', label: 'Statut', type: 'text' },
    { key: 'datePlanifiee', label: 'Date planifiee', type: 'datetime-local' }
  ]
};

export const missionsResource: ResourceConfig = {
  title: 'Missions',
  route: '/missions',
  idKey: 'idMission',
  supportsDelete: true,
  columns: [
    { key: 'idMission', label: 'ID' },
    { key: 'numeroIntervention', label: 'Numero intervention' },
    { key: 'idUtilisateur', label: 'ID utilisateur' },
    { key: 'idClient', label: 'ID client' },
    { key: 'statut', label: 'Statut' }
  ],
  fields: [
    { key: 'idUtilisateur', label: 'ID utilisateur', type: 'number', required: true },
    { key: 'idClient', label: 'ID client', type: 'number', required: true },
    { key: 'idVehicule', label: 'ID vehicule', type: 'number', required: true },
    { key: 'numeroIntervention', label: 'Numero intervention', type: 'text', required: true },
    { key: 'typeIntervention', label: 'Type intervention', type: 'text' },
    { key: 'dateHeureDebut', label: 'Date debut', type: 'datetime-local' },
    { key: 'statut', label: 'Statut', type: 'text' },
    { key: 'dateHeureFin', label: 'Date fin', type: 'datetime-local' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'observations', label: 'Observations', type: 'text' }
  ]
};

export const timeTrackingResource: ResourceConfig = {
  title: 'Pointage',
  route: '/timetracking',
  idKey: 'idPointage',
  supportsDelete: true,
  columns: [
    { key: 'idPointage', label: 'ID' },
    { key: 'idUtilisateur', label: 'ID utilisateur' },
    { key: 'idClient', label: 'ID client' },
    { key: 'dateHeureDebut', label: 'Debut' },
    { key: 'dateHeureFin', label: 'Fin' },
    { key: 'dureeMinutes', label: 'Duree (min)' },
    { key: 'valideAdmin', label: 'Valide admin' }
  ],
  fields: [
    { key: 'idUtilisateur', label: 'ID utilisateur', type: 'number', required: true },
    { key: 'idClient', label: 'ID client', type: 'number' },
    { key: 'dateHeureDebut', label: 'Date debut', type: 'datetime-local' },
    { key: 'dateHeureFin', label: 'Date fin', type: 'datetime-local' },
    { key: 'description', label: 'Description', type: 'text' }
  ]
};

export const filesResource: ResourceConfig = {
  title: 'Fichiers',
  route: '/files',
  idKey: 'idFichier',
  supportsDelete: true,
  columns: [
    { key: 'idFichier', label: 'ID' },
    { key: 'typeFichier', label: 'Type fichier' },
    { key: 'url', label: 'URL' },
    { key: 'missionId', label: 'ID mission' }
  ],
  fields: [
    { key: 'typeFichier', label: 'Type fichier', type: 'text', required: true },
    { key: 'url', label: 'URL', type: 'text', required: true },
    { key: 'missionId', label: 'ID mission', type: 'number', required: true }
  ]
};
