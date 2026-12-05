# 🛍️ ADNANE – Site web e-commerce de mode (`colle Web`)

## 📌 Description
Site vitrine d'une boutique de prêt-à-porter (inspiré de Lee Cooper, Borj Fès) réalisé en **HTML5**, **CSS3**, **Bootstrap 5** et **JavaScript**. Il se compose d'une page d'accueil et de trois pages de catégories (**Homme**, **Femme**, **Enfant**) qui présentent chacune 9 produits avec leur image, leur nom et leur prix en dirhams (DH).

Le site est responsive : sur petit écran, la barre de navigation se transforme en menu burger.

## 🛠️ Technologies
- HTML5
- CSS3 + **Bootstrap 5** (grille, cartes, navbar, boutons)
- JavaScript (menu burger)

## 📁 Structure
```
colle Web/
├── princiapl.html     # page d'accueil
├── homme.html         # catégorie Homme (9 produits)
├── femme.html         # catégorie Femme (9 produits)
├── enfant.html        # catégorie Enfant (9 produits)
├── image/             # photos des produits et bannière
├── style/             # bootstrap.min.css + style.css
├── javascript/        # bootstrap.min.js + script.js
├── screenShots/       # captures utilisées dans ce README
└── README.md
```

## ✨ Fonctionnalités
- **Barre de navigation fixe** (`sticky-top`) : logo *ADNANE* (retour à l'accueil) et liens vers **HOMME**, **FEMME** et **ENFANT**.
- **Bannière promotionnelle** : « SALE – UP TO 50% OFF – Outfits complets & casquettes : révélez votre style », avec un voile sombre et un texte centré.
- **Vitrine de produits** : grille responsive (2 colonnes sur mobile, 3 sur grand écran) avec effet de zoom léger au survol des images.
- **Bloc « Découvrez toute notre collection »** : trois boutons (`VOIR SECTION HOMME →`, `VOIR SECTION FEMME →`, `VOIR SECTION ENFANT →`) qui redirigent vers les pages de catégories.
- **Menu burger** sur mobile : `script.js` ouvre et ferme le menu au clic.

---

## 📸 Aperçu des pages

### 1. Page d'accueil (`princiapl.html`)
Bannière promotionnelle, trois produits phares et boutons de redirection vers les catégories.

![Page d'accueil](screenShots/01_accueil_desktop.png)

### 2. Section Homme (`homme.html`)
9 tenues masculines (*Tenue Week-end Cachemire*, *Classy Street Wear*, *Winter Luxury*, *Ensemble Business Signature*, *Look Street Luxe*, *Le Sportif Luxieux*, etc.).

![Section Homme](screenShots/02_homme_desktop.png)

### 3. Section Femme (`femme.html`)
9 ensembles féminins (*Élégance Royale*, *Velvet Prestige*, *Monarque*, *Winter Élite*, *Maison de Neige*, *Royal Chic*, *Luxe Boréal*, *Velours d'Or*, *Impériale*).

![Section Femme](screenShots/03_femme_desktop.png)

### 4. Section Enfant (`enfant.html`)
9 ensembles pour enfants (*Ensemble Élégance Junior*, *Petit Gentleman*, *Princesse Chic*, *Mini Prestige*, *Douce Élégance*, *Petite Diva*, *Royal Kids*, *Petit Aventurier*, *Gentleman Junior*).

![Section Enfant](screenShots/04_enfant_desktop.png)

### 5. Version mobile (responsive)

| Menu fermé | Menu burger ouvert |
|:---:|:---:|
| ![Mobile](screenShots/05_accueil_mobile.png) | ![Mobile menu](screenShots/06_accueil_mobile_menu.png) |

---

## ▶️ Lancer le projet
1. Cloner le dépôt :
   ```bash
   git clone https://github.com/adnaneelamraoui01-design/projets-web.git
   ```
2. Aller dans le dossier : `cd "projets-web/TP-web/colle Web"`
3. Ouvrir `princiapl.html` dans un navigateur.

## 👤 Auteur
AEA : étudiant en ILIA1 (cycle ingénieur), ENSA Fès, Université Sidi Mohamed Ben Abdellah.
