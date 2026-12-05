# TP2 – JavaScript et manipulation du DOM

## 📌 Description
Ce TP regroupe **15 exercices** (16 mini-applications) de JavaScript côté client, réunis dans une seule page web (`exe/index.html`). Chaque exercice est présenté dans son propre bloc `<fieldset>`.

Les notions travaillées :
- sélection et modification d'éléments du DOM (`getElementById`, `querySelector`, `style`, `classList`) ;
- gestion des événements (`onclick`, `addEventListener`, `mouseenter`, `oninput`, `onresize`) ;
- création dynamique d'éléments (`createElement`, `appendChild`, `remove`) ;
- minuteries (`setInterval`), stockage local (`localStorage`) et glisser-déposer (Drag & Drop).

## 🛠️ Technologies
HTML5 · CSS3 · JavaScript (sans framework)

## 📁 Structure
```
TP2/
├── exe/
│   ├── index.html
│   ├── javascript/script.js
│   ├── style/style.css
│   └── image/          # images du carrousel (exercice 5)
├── screenshots/        # captures utilisées dans ce README
└── README.md
```

## 🖥️ Vue générale
![Vue générale](screenshots/00_vue_generale.png)

---

## 📝 Exercices

### Exercice 1 : Changer la couleur d'un paragraphe
**Description :** un clic sur le bouton fait alterner la couleur de fond de la zone entre `aqua` et `pink` (`element.style.backgroundColor`).

| Avant | Après |
|:---:|:---:|
| ![Ex1 avant](screenshots/exe01_avant.png) | ![Ex1 après](screenshots/exe01_apres.png) |

### Exercice 2 : Masquer / afficher un texte
**Description :** le bouton alterne `display: none` / `display: block` sur le paragraphe, et son libellé passe de « Masquer » à « Afficher ».

| Texte visible | Texte masqué |
|:---:|:---:|
| ![Ex2 visible](screenshots/exe02_visible.png) | ![Ex2 masqué](screenshots/exe02_masque.png) |

### Exercice 3 : Validation d'un formulaire
**Description :** vérifie que les champs *Nom* et *Email* ne sont pas vides (après `trim()`). Message rouge en cas d'erreur, vert en cas de succès.

| Champs vides | Formulaire valide |
|:---:|:---:|
| ![Ex3 erreur](screenshots/exe03_erreur.png) | ![Ex3 succès](screenshots/exe03_succes.png) |

### Exercice 4.1 : Opérations arithmétiques
**Description :** deux nombres et quatre boutons (`+`, `-`, `*`, `/`). Le résultat s'affiche dans un champ en lecture seule. La division par 0 est détectée et signalée.

| 12 / 4 | Division par 0 |
|:---:|:---:|
| ![Ex4.1 division](screenshots/exe041_division.png) | ![Ex4.1 division par zéro](screenshots/exe041_division_zero.png) |

### Exercice 4.2 : Calculatrice
**Description :** calculatrice avec écran, chiffres, opérateurs, effacement total (`C`), retour arrière (⌫) et `=`. Les expressions invalides ou les résultats infinis affichent « Erreur ». Exemple : `1 2 + 3 * 4 =` donne `24`.

![Ex4.2 calculatrice](screenshots/exe042_calculatrice.png)

### Exercice 5 : Carrousel d'images
**Description :** trois images défilent avec les boutons *précédent* / *suivant* grâce à `transform: translateX()` et une transition CSS. Le défilement est circulaire (opérateur modulo).

| Image 1 | Image 2 (après « suivant ») |
|:---:|:---:|
| ![Ex5 image 1](screenshots/exe05_image1.png) | ![Ex5 image 2](screenshots/exe05_image2.png) |

### Exercice 6 : Menu déroulant
**Description :** un clic sur le bouton *Menu* affiche ou cache la liste de liens (`classList.toggle`).

| Menu fermé | Menu ouvert |
|:---:|:---:|
| ![Ex6 fermé](screenshots/exe06_ferme.png) | ![Ex6 ouvert](screenshots/exe06_ouvert.png) |

### Exercice 7 : Chronomètre
**Description :** un compteur mis à jour chaque seconde avec `setInterval` et affiché dans un bloc stylisé.

![Ex7 chrono](screenshots/exe07_chrono.png)

### Exercice 8 : Survol de la souris
**Description :** deux boîtes qui changent de couleur quand la souris entre ou sort (`mouseenter` / `mouseleave`).

| Survol de la boîte 1 | Survol de la boîte 2 |
|:---:|:---:|
| ![Ex8 boîte 1](screenshots/exe08_survol_boite1.png) | ![Ex8 boîte 2](screenshots/exe08_survol_boite2.png) |

### Exercice 9 : Liste de tâches (To-Do)
**Description :** on saisit une tâche et on clique sur *Ajouter*. Un `<li>` est créé dynamiquement avec un bouton « supprimer cette tâche » qui le retire de la liste.

![Ex9 to-do](screenshots/exe09_todo.png)

### Exercice 10 : Notification
**Description :** le bouton *Ouvrir* affiche une fenêtre de notification en haut à gauche (`position: fixed`). Le bouton *Fermer* la masque.

![Ex10 notification](screenshots/exe10_notification.png)

### Exercice 11 : Recherche dans un tableau
**Description :** filtrage en temps réel (`oninput`) des lignes d'un tableau de produits : seules les lignes contenant le texte saisi (insensible à la casse) restent visibles.

| Recherche « jean » | Recherche « o » |
|:---:|:---:|
| ![Ex11 jean](screenshots/exe11_recherche_jean.png) | ![Ex11 o](screenshots/exe11_recherche_o.png) |

### Exercice 12 : Affichage responsive avec JavaScript
**Description :** selon la largeur de la fenêtre (`window.innerWidth`, événement `onresize`), la page s'adapte :
- **≥ 900 px** : 5 blocs en ligne ;
- **600 à 899 px** : 4 blocs en ligne ;
- **< 600 px** : 3 blocs en colonne.

| Grand écran | Écran moyen | Petit écran |
|:---:|:---:|:---:|
| ![Ex12 grand](screenshots/exe12_grand_ecran.png) | ![Ex12 moyen](screenshots/exe12_ecran_moyen.png) | ![Ex12 petit](screenshots/exe12_petit_ecran.png) |

### Exercice 13 : Barre de progression
**Description :** chaque clic sur le bouton fait avancer la barre de 10 % (plafonnée à 100 %). La largeur et le texte sont mis à jour en JavaScript.

![Ex13 progression](screenshots/exe13_progression.png)

### Exercice 14 : Glisser-déposer (Drag & Drop)
**Description :** trois éléments `draggable` peuvent être déplacés de la *Zone 1* vers la *Zone de dépôt* grâce aux événements `ondragstart`, `ondragover` et `ondrop`.

| Avant | Après (éléments 1 et 3 déplacés) |
|:---:|:---:|
| ![Ex14 avant](screenshots/exe14_avant.png) | ![Ex14 après](screenshots/exe14_apres.png) |

### Exercice 15 : Thème clair / sombre
**Description :** le bouton bascule la classe `sombre` sur le `<body>` et mémorise le choix dans `localStorage`, ce qui conserve le thème après rechargement de la page.

![Ex15 thème sombre](screenshots/exe15_theme_sombre.png)

---

## ▶️ Lancer le projet
1. Cloner le dépôt :
   ```bash
   git clone https://github.com/adnaneelamraoui01-design/projets-web.git
   ```
2. Aller dans le dossier : `cd projets-web/TP-web/TP2/exe`
3. Ouvrir `index.html` dans un navigateur.

## 👤 Auteur
AEA : étudiant en CP2, ENSA Fès (filière ILIA), Université Sidi Mohamed Ben Abdellah.
