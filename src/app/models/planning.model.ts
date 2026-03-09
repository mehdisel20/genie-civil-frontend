export interface Planning {
  idPlanification?: number;
  idUtilisateur: number;
  idClient: number;
  idVehicule: number;
  creeParId: number;
  description?: string;
  statut?: string;
  datePlanifiee?: string;
  dateCreation?: string;
}
