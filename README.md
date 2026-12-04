# To Do List Adnane

TP React : connexion, To-Do List, section Films, footer et switch de thème.
Technologies : React, Vite, React Router, Tailwind CSS, DaisyUI.

## Lancer le projet

cd exe-tous
npm install
npm run dev

## Résultats

### 1. Page de connexion
![Page de connexion](https://github.com/adnaneelamraoui01-design/exetous/blob/142c07676d15e9573d92fcbb577c33ac42e3dfdf/exe-tous/docs/resultats/connexion.png)

### 2. To-Do List
![To-Do List](https://github.com/adnaneelamraoui01-design/exetous/blob/142c07676d15e9573d92fcbb577c33ac42e3dfdf/exe-tous/docs/resultats/todolost.png)

### 3. Section Films
![Section Films](https://github.com/adnaneelamraoui01-design/exetous/blob/142c07676d15e9573d92fcbb577c33ac42e3dfdf/exe-tous/docs/resultats/films.png)

### 4. Bouton switch thème (sombre / clair)
Un bouton en haut à droite (icône lune / soleil) permet de basculer entre le thème clair et le thème sombre. Il est affiché sur toutes les pages (Connexion, To-Do List, Films) car il est placé une seule fois dans `App.jsx`, en dehors des `<Routes>`.

- Le composant est dans `src/assets/components/ThemeToggle.jsx`
- Le thème est appliqué avec l'attribut `data-theme` sur la balise `<html>` (DaisyUI)
- Le choix est sauvegardé dans le `localStorage`, donc conservé après rechargement de la page
- Les composants utilisent les classes DaisyUI (`bg-base-100`, `text-base-content`, `border-base-300`...) pour que les couleurs changent automatiquement avec le thème
**Thème sombre**
![Thème sombre](https://github.com/adnaneelamraoui01-design/TodoList-React-avec-Authentification-films/blob/a5ac35d63b23ffd55cee97f3ac383c284cc814ad/exe-tous/docs/resultats/switch.png)
