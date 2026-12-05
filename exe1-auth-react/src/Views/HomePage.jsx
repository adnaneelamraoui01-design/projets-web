import { useState } from "react";
import LoginPage from "./LoginPage";

function HomePage() {
  // État d'authentification et utilisateur courant (comme _isAuthenticated
  // et _currentUser en Flutter)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Le menu latéral est-il ouvert ?
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Faut-il afficher la page de connexion ? (remplace Navigator.push)
  const [showLogin, setShowLogin] = useState(false);

  // Callback appelé par LoginPage quand le formulaire est valide
  function handleLogin(user) {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setShowLogin(false); // retour à la page principale (comme Navigator.pop)
  }

  // Déconnexion : on remet tout à l'état initial
  function handleLogout() {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setIsDrawerOpen(false); // ferme le menu
  }

  // Clic sur "Login" dans le menu : ferme le menu et ouvre la page de connexion
  function goToLogin() {
    setIsDrawerOpen(false);
    setShowLogin(true);
  }

  // Si showLogin vaut true, on affiche la page de connexion à la place.
  // HomePage reste montée, donc son état (utilisateur...) n'est pas perdu.
  if (showLogin) {
    return (
      <LoginPage onLogin={handleLogin} onBack={() => setShowLogin(false)} />
    );
  }

  return (
    <div className="page">
      {/* ----- AppBar avec bouton qui ouvre le menu ----- */}
      <header className="app-bar">
        <button className="icon-btn" onClick={() => setIsDrawerOpen(true)}>
          ☰
        </button>
        <h1>Accueil</h1>
      </header>

      {/* ----- Fond sombre : un clic dessus ferme le menu ----- */}
      {isDrawerOpen && (
        <div className="overlay" onClick={() => setIsDrawerOpen(false)} />
      )}

      {/* ----- Drawer (menu latéral) ----- */}
      {/* La classe "open" fait glisser le menu dans l'écran (voir CSS) */}
      <aside className={isDrawerOpen ? "drawer open" : "drawer"}>
        {isAuthenticated && currentUser ? (
          <>
            {/* Après connexion : en-tête avec avatar, nom et email */}
            <div className="drawer-header user">
              <div className="avatar">{currentUser.getInitials()}</div>
              <p className="user-name">{currentUser.name}</p>
              <p className="user-email">{currentUser.email}</p>
            </div>
            <button className="drawer-item" onClick={handleLogout}>
              🚪 Logout
            </button>
          </>
        ) : (
          <>
            {/* Avant connexion : en-tête simple "Menu" */}
            <div className="drawer-header">
              <span>Menu</span>
            </div>
            <button className="drawer-item" onClick={goToLogin}>
              ➡️ Login
            </button>
          </>
        )}
      </aside>

      {/* ----- Contenu principal ----- */}
      <main className="content">
        <p>
          {isAuthenticated
            ? `Bienvenue, ${currentUser.name} !`
            : "Vous n'êtes pas connecté."}
        </p>
      </main>
    </div>
  );
}

export default HomePage;