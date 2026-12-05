# TP1 – Développement Web (HTML / CSS / JavaScript)

## 📌 Description
Ce TP regroupe quatre exercices d'initiation au développement web côté client, réalisés avec **HTML5**, **CSS3** et **JavaScript** (sans framework). Chaque exercice est autonome : il possède son propre `index.html`, sa feuille de style et son script.

L'objectif est de manipuler le **DOM**, de gérer les **événements** (clics sur des boutons), de traiter des **formulaires** et de réaliser de petits calculs et validations en JavaScript.

## 🛠️ Technologies
- HTML5
- CSS3
- JavaScript (DOM, événements)

## 📁 Structure
```
TP1/
├── exe1/        # QCM
│   ├── index.html
│   ├── javascript/script.js
│   └── style/style.css
├── exe2/        # Vérification d'e-mail
├── exe3/        # Tri d'une liste
├── exe4/        # Somme de temps
├── screenshots/ # Captures d'écran utilisées dans ce README
└── README.md
```

## 📝 Exercices

### Exercice 1 : QCM (HTML, CSS, JS)
**Description :** un questionnaire de 5 questions (3 à choix multiples avec cases à cocher, 2 à choix simple avec boutons radio). Trois boutons :
- **Initialiser** : remet le formulaire à zéro (`form.reset()`).
- **Correction** : ouvre une nouvelle fenêtre avec le corrigé, les bonnes réponses étant soulignées en vert.
- **Résultats** : ouvre une nouvelle fenêtre indiquant, question par question, si la réponse est correcte (vert) ou incorrecte (rouge), puis la note finale sur 5.

**Fichiers :** `exe1/index.html`, `exe1/javascript/script.js`, `exe1/style/style.css`

| Formulaire vide | Réponses cochées |
|:---:|:---:|
| ![QCM vide](screenshots/exe1_formulaire.png) | ![QCM rempli](screenshots/exe1_reponses.png) |

| Fenêtre « Correction » | Fenêtre « Résultats » |
|:---:|:---:|
| ![Correction](screenshots/exe1_correction.png) | ![Résultats](screenshots/exe1_resultats.png) |

---

### Exercice 2 : Vérification d'un e-mail
**Description :** l'utilisateur saisit une adresse e-mail et clique sur **check**. Le script vérifie avec `indexOf` qu'il y a un `@` qui n'est pas en première position, puis un `.` placé après le `@` et qui n'est pas le dernier caractère. Le message « Email valide » s'affiche en vert, sinon « Email non valide » en rouge.

**Fichiers :** `exe2/index.html`, `exe2/javascript/script.js`, `exe2/style/style.css`

| E-mail valide | E-mail non valide |
|:---:|:---:|
| ![Email valide](screenshots/exe2_valide.png) | ![Email invalide](screenshots/exe2_invalide.png) |

---

### Exercice 3 : Tri d'une liste de nombres
**Description :** l'utilisateur saisit des nombres séparés par des virgules. Le texte est découpé avec `split(",")`, converti en nombres avec `map(Number)`, trié par un **tri à bulles** écrit à la main, puis affiché avec `join(", ")`.

**Fichiers :** `exe3/index.html`, `exe3/javascript/script.js`, `exe3/style/style.css`

![Tri d'une liste](screenshots/exe3_tri.png)

---

### Exercice 4 : Somme de temps
**Description :** l'utilisateur saisit trois durées (heures, minutes, secondes). Le bouton **Somme** convertit tout en secondes, additionne, puis réécrit le total en **jours / heures / minutes / secondes**. Le bouton **Effacer** réinitialise le formulaire.

Exemple : 1 h 45 min 30 s + 10 h 20 min 40 s + 13 h 30 min 50 s = **1 jour 1 h 37 min 0 s**.

**Fichiers :** `exe4/index.html`, `exe4/javascript/script.js`, `exe4/style/style.css`

![Somme de temps](screenshots/exe4_somme.png)

---

## ▶️ Lancer le projet
1. Cloner le dépôt :
   ```bash
   git clone https://github.com/adnaneelamraoui01-design/projets-web.git
   ```
2. Aller dans le dossier : `cd projets-web/TP-web/TP1`
3. Ouvrir le fichier `index.html` de l'exercice voulu (`exe1` à `exe4`) dans un navigateur.

> Pour l'exercice 1, autoriser les fenêtres pop-up dans le navigateur (les boutons *Correction* et *Résultats* ouvrent une nouvelle fenêtre).

## 👤 Auteur
AEA – Étudiant en CP2, ENSA Fès (filière ILIA), Université Sidi Mohamed Ben Abdellah.
