// Données mock pour Room Radar - IMT Atlantique

const MOCK_DATA = {
  salles: [
    {
      id: 1,
      nom: "Amphi A",
      reference: "BT-A-001",
      batiment: "Bâtiment A",
      etage: 0,
      surface: 150,
      capacite: 200,
      type: "Amphithéâtre",
      materiel: ["Vidéoprojecteur", "Sono", "Micro HF", "Tableau blanc"],
      disponible: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%234A5568' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%23FFF'%3EAmphi A%3C/text%3E%3C/svg%3E",
      reservations: [
        { date: "2025-11-26", debut: "08:00", fin: "10:00", utilisateur: "Prof. Martin", motif: "Cours IHM" },
        { date: "2025-11-26", debut: "14:00", fin: "16:00", utilisateur: "Prof. Durand", motif: "Conférence" },
        { date: "2025-11-27", debut: "10:00", fin: "12:00", utilisateur: "Prof. Bernard", motif: "TD Algo" }
      ]
    },
    {
      id: 2,
      nom: "Salle TP Info 1",
      reference: "BT-B-201",
      batiment: "Bâtiment B",
      etage: 2,
      surface: 80,
      capacite: 30,
      type: "Salle TP",
      materiel: ["30 PC", "Vidéoprojecteur", "Tableau blanc", "Prises électriques"],
      disponible: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%232D3748' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23FFF'%3ETP Info 1%3C/text%3E%3C/svg%3E",
      reservations: [
        { date: "2025-11-26", debut: "10:00", fin: "12:00", utilisateur: "Prof. Leroy", motif: "TP Python" }
      ]
    },
    {
      id: 3,
      nom: "Salle Réunion C12",
      reference: "BT-C-012",
      batiment: "Bâtiment C",
      etage: 0,
      surface: 25,
      capacite: 8,
      type: "Salle de réunion",
      materiel: ["Écran interactif", "Visio", "Tableau blanc"],
      disponible: false,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%231A202C' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23FFF'%3ERéunion C12%3C/text%3E%3C/svg%3E",
      reservations: [
        { date: "2025-11-26", debut: "09:00", fin: "11:00", utilisateur: "Équipe Recherche", motif: "Réunion projet" },
        { date: "2025-11-26", debut: "14:00", fin: "15:30", utilisateur: "Direction", motif: "Comité" }
      ]
    },
    {
      id: 4,
      nom: "Lab Électronique",
      reference: "BT-D-105",
      batiment: "Bâtiment D",
      etage: 1,
      surface: 60,
      capacite: 20,
      type: "Laboratoire",
      materiel: ["Oscilloscopes", "Alimentations", "Multimètres", "Fers à souder", "Composants"],
      disponible: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%232C5282' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%23FFF'%3ELab Électronique%3C/text%3E%3C/svg%3E",
      reservations: []
    },
    {
      id: 5,
      nom: "Salle TD A23",
      reference: "BT-A-023",
      batiment: "Bâtiment A",
      etage: 0,
      surface: 50,
      capacite: 40,
      type: "Salle TD",
      materiel: ["Vidéoprojecteur", "Tableau blanc", "Tables mobiles"],
      disponible: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23385898' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23FFF'%3ETD A23%3C/text%3E%3C/svg%3E",
      reservations: [
        { date: "2025-11-27", debut: "08:00", fin: "10:00", utilisateur: "Prof. Petit", motif: "TD Maths" }
      ]
    },
    {
      id: 6,
      nom: "Studio Maker",
      reference: "BT-E-001",
      batiment: "Bâtiment E",
      etage: 0,
      surface: 100,
      capacite: 15,
      type: "Atelier",
      materiel: ["Imprimantes 3D", "Découpe laser", "Outils bricolage", "Tables de travail"],
      disponible: true,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23744210' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%23FFF'%3EStudio Maker%3C/text%3E%3C/svg%3E",
      reservations: []
    }
  ],

  mesReservations: [
    {
      id: 101,
      salle: "Amphi A",
      reference: "BT-A-001",
      date: "2025-11-28",
      debut: "14:00",
      fin: "16:00",
      motif: "Présentation projet",
      statut: "confirmée"
    },
    {
      id: 102,
      salle: "Salle Réunion C12",
      reference: "BT-C-012",
      date: "2025-11-29",
      debut: "10:00",
      fin: "11:00",
      motif: "Réunion groupe",
      statut: "confirmée"
    },
    {
      id: 103,
      salle: "TP Info 1",
      reference: "BT-B-201",
      date: "2025-11-25",
      debut: "15:00",
      fin: "17:00",
      motif: "TP perso",
      statut: "passée"
    }
  ],

  signalements: [
    {
      id: 201,
      type: "matériel",
      salle: "TP Info 1",
      reference: "BT-B-201",
      description: "PC n°12 ne démarre plus",
      date: "2025-11-25",
      statut: "en cours",
      auteur: "Étudiant A"
    },
    {
      id: 202,
      type: "objet",
      salle: "Amphi A",
      reference: "BT-A-001",
      description: "Clé USB oubliée sur le bureau",
      date: "2025-11-26",
      statut: "non traité",
      auteur: "Étudiant B"
    }
  ],

  utilisateur: {
    nom: "Dupont",
    prenom: "Marie",
    email: "marie.dupont@imt-atlantique.fr",
    role: "étudiant",
    annee: "FIL A1"
  }
};

// Helper functions
function getSalleById(id) {
  return MOCK_DATA.salles.find(s => s.id === parseInt(id));
}

function getReservationsBySalle(salleId) {
  const salle = getSalleById(salleId);
  return salle ? salle.reservations : [];
}

function filtrerSalles(criteres) {
  let salles = [...MOCK_DATA.salles];
  
  if (criteres.recherche) {
    const terme = criteres.recherche.toLowerCase();
    salles = salles.filter(s => 
      s.nom.toLowerCase().includes(terme) ||
      s.reference.toLowerCase().includes(terme) ||
      s.batiment.toLowerCase().includes(terme)
    );
  }
  
  if (criteres.type) {
    salles = salles.filter(s => s.type === criteres.type);
  }
  
  if (criteres.capaciteMin) {
    salles = salles.filter(s => s.capacite >= criteres.capaciteMin);
  }
  
  if (criteres.disponible !== undefined) {
    salles = salles.filter(s => s.disponible === criteres.disponible);
  }
  
  return salles;
}

// Rendre disponible globalement
if (typeof window !== 'undefined') {
  window.MOCK_DATA = MOCK_DATA;
  window.getSalleById = getSalleById;
  window.getReservationsBySalle = getReservationsBySalle;
  window.filtrerSalles = filtrerSalles;
}

