# Room Radar - Prototypes IHM

Application web de gestion des salles de l'IMT Atlantique, développée dans le cadre du projet IHM - FIL A1.

## 📋 Contexte du projet

Room Radar permet de :
- 🔍 Trouver et visualiser les salles de l'IMT
- 📅 Consulter les plannings et réserver des salles
- ⚠️ Signaler des dysfonctionnements matériels
- 🔍 Signaler des objets oubliés
- 📷 Scanner des QR codes pour accéder rapidement aux informations d'une salle
- ⚙️ Gérer les salles et le matériel (pour les admins)

## 🎨 Deux versions de prototypes

Ce projet contient **2 versions d'interface** pour permettre des tests utilisateurs comparatifs :

### Version 1 : Interface Classique
- Navigation par **onglets horizontaux**
- Liste de salles avec **filtres latéraux**
- Planning en **vue calendrier**
- Design sobre et traditionnel
- **Dossier :** `prototype-v1/`

### Version 2 : Interface Moderne
- Navigation par **drawer latéral**
- **Vue carte interactive** du campus
- Planning en **vue timeline**
- Design moderne avec dégradés
- **Dossier :** `prototype-v2/`

## 🚀 Lancement des prototypes

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation nécessaire !

### Étapes

#### Méthode 1 : Ouvrir directement dans le navigateur

**Version 1 :**
```bash
# Depuis la racine du projet
open prototype-v1/index.html
# ou double-cliquez sur prototype-v1/index.html
```

**Version 2 :**
```bash
# Depuis la racine du projet
open prototype-v2/index.html
# ou double-cliquez sur prototype-v2/index.html
```

#### Méthode 2 : Avec un serveur local (recommandé)

Si vous voulez éviter les problèmes CORS :

```bash
# Python 3
python3 -m http.server 8000

# Node.js (npx)
npx serve

# PHP
php -S localhost:8000
```

Puis ouvrez :
- **Version 1 :** http://localhost:8000/prototype-v1/
- **Version 2 :** http://localhost:8000/prototype-v2/

## 📂 Structure du projet

```
RoomRadar/
├── README.md                    # Ce fichier
├── mock-data.js                # Données simulées (salles, réservations, etc.)
│
├── prototype-v1/               # Version 1 - Interface Classique
│   ├── index.html              # Page d'accueil - Recherche
│   ├── salle-detail.html       # Détail d'une salle
│   ├── reservation.html        # Formulaire de réservation
│   ├── historique.html         # Mes réservations
│   ├── signalement.html        # Signalements
│   ├── admin.html              # Interface admin
│   └── styles.css              # Styles Version 1
│
└── prototype-v2/               # Version 2 - Interface Moderne
    ├── index.html              # Page d'accueil - Vue Carte
    ├── liste.html              # Liste des salles
    ├── salle-detail.html       # Détail d'une salle
    ├── reservation.html        # Formulaire de réservation
    ├── historique.html         # Mes réservations
    ├── signalement.html        # Signalements
    ├── admin.html              # Interface admin
    └── styles.css              # Styles Version 2
```

## 🎯 Fonctionnalités implémentées

### Pour les utilisateurs

✅ **Recherche et filtres**
- Recherche par nom, référence, bâtiment
- Filtres : type, capacité, disponibilité
- Recherche en temps réel

✅ **Visualisation des salles**
- Liste complète avec aperçu
- Carte interactive (V2)
- Fiche détaillée : capacité, surface, type, matériel
- Planning du jour

✅ **Réservation**
- Réservation simple (un créneau)
- Réservation groupée (plusieurs créneaux)
- Récapitulatif en temps réel
- Règles de réservation affichées

✅ **Historique**
- Réservations à venir
- Réservations passées
- Modification / Annulation

✅ **Signalements**
- Problème matériel avec niveau de gravité
- Objet oublié avec localisation
- Suivi du statut

✅ **QR Code** (simulé)
- Bouton pour scanner un QR code
- Accès rapide aux infos de la salle

### Pour les admins

✅ **Gestion complète**
- Vue de toutes les réservations
- CRUD des salles
- CRUD du matériel
- Traitement des signalements
- Statistiques en temps réel

## 🧪 Tests utilisateurs

### Comment utiliser ces prototypes pour vos tests

1. **Préparer les scénarios** :
   - "Trouvez une salle pour 30 personnes disponible demain après-midi"
   - "Réservez l'Amphi A pour une présentation"
   - "Signalez un PC qui ne fonctionne pas dans la salle TP Info 1"

2. **Tester les deux versions** avec différents utilisateurs

3. **Observer** :
   - Temps d'accomplissement des tâches
   - Nombre de clics
   - Erreurs et difficultés
   - Commentaires spontanés

4. **Comparer** les deux versions :
   - Laquelle est plus intuitive ?
   - Laquelle est plus rapide ?
   - Laquelle préfèrent les utilisateurs ?

### Avantages de chaque version

**Version 1 (Classique) :**
- ✅ Navigation simple et familière
- ✅ Toutes les options visibles
- ✅ Pas de courbe d'apprentissage
- ❌ Moins moderne visuellement

**Version 2 (Moderne) :**
- ✅ Design attractif et moderne
- ✅ Carte interactive engageante
- ✅ Navigation fluide (drawer)
- ❌ Peut être moins immédiate

## 📊 Données mock

Les données sont dans `mock-data.js` :
- 6 salles (Amphi, TP, TD, Réunion, Lab, Atelier)
- Plusieurs réservations par salle
- 2 signalements exemple
- 3 réservations pour l'utilisateur connecté

**Utilisateur par défaut :** Marie Dupont, FIL A1

## 🔄 Étapes du projet IHM

- [x] 1. Analyse de l'activité
- [x] 2. Questionnaire
- [x] 3. Brainstorming
- [x] 4. Conception
- [x] 5. Interfaces papier (2 versions)
- [x] 6. **Prototypes** (2 versions) ← **VOUS ÊTES ICI**
- [ ] 7. Tests utilisateurs (2 séries)
- [ ] 8. Démonstrateur (Angular)
- [ ] 9. Guerrilla testing

## 🛠️ Technologies utilisées

- **HTML5** : structure des pages
- **CSS3** : styles et mise en page (Grid, Flexbox)
- **JavaScript Vanilla** : interactions et données mock
- **Pas de framework** : pour rester simple et rapide

## ⚠️ Limitations (volontaires)

Ces prototypes sont **front-only** :
- Pas de vrai backend
- Données mockées (pas de persistance)
- Certaines actions affichent des alertes (simulation)
- Le scan QR code est simulé
- Pas de vraie authentification

**C'est normal !** L'objectif est de tester l'interface, pas la technique.

## 📝 Notes pour la soutenance

Points à mettre en avant :
1. **Démarche de conception** : vous avez créé 2 versions pour comparer
2. **Tests utilisateurs** : utilisez ces prototypes pour valider vos choix
3. **Décisions éclairées** : vous pourrez justifier pourquoi vous gardez telle ou telle version
4. **Itération** : montrez que vous avez écouté les retours utilisateurs

## 🎓 Pour aller plus loin

Après les tests utilisateurs :
1. Analysez les résultats
2. Identifiez la version gagnante (ou un mix des deux)
3. Créez le démonstrateur Angular basé sur la version validée
4. Ajoutez un vrai backend si nécessaire

## 🤝 Contributeurs

Projet IHM - FIL A1 - IMT Atlantique

---

**Bon courage pour vos tests utilisateurs ! 🚀**

