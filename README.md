# 🏋️ Workout Tracker — Angular 20 + Firebase

Application de suivi de routine sportive avec synchronisation en temps réel via Cloud Firestore.

---

## 🚀 Démarrage Rapide

### 1. Prérequis

```bash
node -v   # >= 20.x
npm -v    # >= 10.x
ng version # Angular CLI 20
```

Installer Angular CLI si nécessaire :
```bash
npm install -g @angular/cli@20
```

---

### 2. Créer le projet Firebase

1. Aller sur [console.firebase.google.com](https://console.firebase.google.com)
2. **Créer un nouveau projet** (ex : `workout-tracker`)
3. Dans **Firestore Database** → cliquer "Créer une base de données" → mode **Test** (pour débuter)
4. Dans **Paramètres du projet** → onglet **Vos applications** → ajouter une app Web `</>`
5. Copier la configuration Firebase affichée

---

### 3. Configurer l'environnement

Ouvrir `src/environments/environment.ts` et remplacer les valeurs :

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "VOTRE_API_KEY",
    authDomain: "VOTRE_PROJECT_ID.firebaseapp.com",
    projectId: "VOTRE_PROJECT_ID",
    storageBucket: "VOTRE_PROJECT_ID.appspot.com",
    messagingSenderId: "VOTRE_SENDER_ID",
    appId: "VOTRE_APP_ID"
  }
};
```

Faire de même dans `src/environments/environment.prod.ts`.

---

### 4. Installer les dépendances

```bash
npm install
```

---

### 5. Lancer l'application

```bash
ng serve
```

Ouvrir [http://localhost:4200](http://localhost:4200)

---

## 📁 Architecture du Projet

```
src/
├── app/
│   ├── models/
│   │   └── exercise.model.ts          # Interface TypeScript + types
│   ├── services/
│   │   └── exercise.service.ts        # Service Firestore (CRUD centralisé)
│   ├── components/
│   │   ├── exercise-list/             # Composant principal (affichage + filtres)
│   │   │   ├── exercise-list.component.ts
│   │   │   ├── exercise-list.component.html
│   │   │   └── exercise-list.component.css
│   │   ├── exercise-form/             # Formulaire d'ajout (modal)
│   │   │   ├── exercise-form.component.ts
│   │   │   ├── exercise-form.component.html
│   │   │   └── exercise-form.component.css
│   │   └── confirm-dialog/            # Dialog de confirmation suppression
│   │       ├── confirm-dialog.component.ts
│   │       ├── confirm-dialog.component.html
│   │       └── confirm-dialog.component.css
│   ├── app.component.ts               # Root component
│   ├── app.config.ts                  # Providers Firebase + Router
│   └── app.routes.ts
├── environments/
│   ├── environment.ts                 # Config Firebase (dev)
│   └── environment.prod.ts            # Config Firebase (prod)
├── styles.css                         # Styles globaux + fonts
└── main.ts                            # Bootstrap Angular
```

---

## ✅ Fonctionnalités Implémentées

| Fonctionnalité | Détail |
|---|---|
| **CREATE** | Formulaire modal avec validation réactive (ReactiveFormsModule) |
| **READ** | Liste synchronisée en temps réel via `collectionData()` |
| **UPDATE – Statut** | Bouton "✓ Terminé" / "↩ En cours" |
| **UPDATE – Favori** | Bouton "★ Favori" |
| **UPDATE – Édition** | Mode édition inline des champs (optionnel) |
| **DELETE** | Bouton suppression + dialog de confirmation |
| **Filtres** | Par jour de semaine + par statut |
| **Stats** | Compteurs Total / Terminés / Favoris / Progression % |

---

## 🗃️ Modèle de Données (Firestore)

Collection : **`exercices`**

| Champ | Type | Description |
|---|---|---|
| `nom` | `string` | Nom de l'exercice |
| `series` | `number` | Nombre de séries |
| `repetitions` | `number` | Nombre de répétitions |
| `poids` | `number` | Poids utilisé (kg) |
| `jour` | `JourSemaine` | Lundi → Dimanche |
| `termine` | `boolean` | Statut terminé |
| `favori` | `boolean` | Favori |
| `createdAt` | `Timestamp` | Horodatage Firebase |

---

## 🔧 Règles Firestore (Mode Développement)

Dans la console Firebase → Firestore → **Règles** :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /exercices/{docId} {
      allow read, write: if true; // ⚠️ À sécuriser en production
    }
  }
}
```

---

## 🏗️ Build Production

```bash
ng build --configuration production
```

Le dossier `dist/workout-tracker/` peut être déployé sur **Firebase Hosting** :

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

---

## 📦 Dépendances Principales

- `@angular/core` ^20.0.0
- `@angular/fire` ^19.0.0 — SDK Angular pour Firebase
- `firebase` ^11.0.0
- `rxjs` ~7.8.0

---

## 🎨 Design

- Thème sombre industriel (dark mode natif)
- Typographie : **Bebas Neue** (titres) + **Barlow** (corps)
- Palette : fond `#0e0e10`, accent orange `#ff6b35`
- Animations CSS : cartes, modales, dialogs
