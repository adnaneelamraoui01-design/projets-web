import { useState } from "react";
import { User } from "../models/User";

// Regex d'email : texte@domaine.extension
const EMAIL_REGEX = /^[\w.+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

// Props reçues du parent (HomePage) :
//  - onLogin : callback appelé avec le User une fois le formulaire valide
//  - onBack  : retour à la page principale sans se connecter
function LoginPage({ onLogin, onBack }) {
  // Valeurs des trois champs (inputs "contrôlés" : React garde la valeur)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // true = mot de passe caché (comme obscureText en Flutter)
  const [obscure, setObscure] = useState(true);

  // Messages d'erreur : { name: "...", email: "...", password: "..." }
  const [errors, setErrors] = useState({});

  // Vérifie les champs et renvoie un objet d'erreurs (vide = tout est bon)
  function validate() {
    const newErrors = {};

    // Nom : obligatoire, minimum 2 caractères
    if (name.trim() === "") {
      newErrors.name = "Le nom est obligatoire";
    } else if (name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères";
    }

    // Email : obligatoire, format valide (regex)
    if (email.trim() === "") {
      newErrors.email = "L'email est obligatoire";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Format d'email invalide";
    }

    // Mot de passe : obligatoire, minimum 6 caractères
    if (password === "") {
      newErrors.password = "Le mot de passe est obligatoire";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 caractères";
    }

    return newErrors;
  }

  // Appelée quand on clique sur "Se connecter"
  function handleSubmit(event) {
    event.preventDefault(); // empêche le rechargement de la page par le formulaire

    const newErrors = validate();
    setErrors(newErrors); // affiche les erreurs éventuelles

    // Object.keys(...).length === 0 : aucune erreur
    if (Object.keys(newErrors).length === 0) {
      const user = new User({
        id: Date.now().toString(),
        name: name.trim(),
        email: email.trim(),
        password: password,
        createdAt: new Date(),
      });

      onLogin(user); // renvoie l'utilisateur à HomePage via le callback
    }
  }

  return (
    <div className="page">
      <header className="app-bar">
        {/* Bouton retour (équivalent de la flèche de l'AppBar Flutter) */}
        <button className="icon-btn" onClick={onBack}>←</button>
        <h1>Connexion</h1>
      </header>

      {/* noValidate : on laisse notre propre validation gérer les erreurs */}
      <form className="form" onSubmit={handleSubmit} noValidate>
        {/* ----- Nom ----- */}
        <div className="field">
          <div className="input-row">
            <span className="icon">👤</span>
            <input
              type="text"
              placeholder="Nom"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        {/* ----- Email ----- */}
        <div className="field">
          <div className="input-row">
            <span className="icon">✉️</span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* ----- Mot de passe ----- */}
        <div className="field">
          <div className="input-row">
            <span className="icon">🔒</span>
            <input
              // password = caché, text = visible
              type={obscure ? "password" : "text"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {/* Bouton œil : inverse l'état à chaque clic */}
            <button
              type="button" /* type="button" : ne soumet pas le formulaire */
              className="icon-btn"
              onClick={() => setObscure(!obscure)}
            >
              {obscure ? "👁️" : "🙈"}
            </button>
          </div>
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        <button type="submit" className="primary-btn">Se connecter</button>
      </form>
    </div>
  );
}

export default LoginPage;