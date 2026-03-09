export interface TimeTracking {
  idPointage?: number;
  idUtilisateur: number;
  idClient?: number | null;
  dateHeureDebut?: string;
  dateHeureFin?: string;
  description?: string;
  dureeMinutes?: number;
  valideAdmin?: boolean;
  dateSaisie?: string;
}

export interface TimeTrackingSummary {
  idUtilisateur: number | null;
  totalJournalierMinutes: number;
  totalHebdomadaireMinutes: number;
  totalMensuelMinutes: number;
}
