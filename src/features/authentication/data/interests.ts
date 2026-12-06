export interface AuthInterest {
  id: string;
  label: string;
  description: string;
}

export const AUTH_INTERESTS: AuthInterest[] = [
  { id: "history", label: "Histoire", description: "Les grandes périodes et événements historiques." },
  { id: "culture", label: "Culture", description: "Traditions, pratiques et expressions culturelles." },
  { id: "heritage", label: "Patrimoine", description: "Sites, objets et héritages à préserver." },
  { id: "people", label: "Personnages", description: "Figures qui ont marqué notre histoire." },
  { id: "geography", label: "Territoires", description: "Provinces, villes et paysages de la RDC." },
  { id: "traditions", label: "Traditions", description: "Savoirs, coutumes et héritages transmis." },
];
