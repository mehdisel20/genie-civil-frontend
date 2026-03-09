export interface Mission {
  idMission?: number;
  idUtilisateur: number;
  idClient: number;
  idVehicule: number;
  numeroIntervention: string;
  typeIntervention?: string;
  dateHeureDebut?: string;
  statut?: string;
  dateHeureFin?: string;
  dureeTotale?: number;
  description?: string;
  observations?: string;
}
