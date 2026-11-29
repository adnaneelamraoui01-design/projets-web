// Modèle utilisateur (équivalent de la classe User en Dart)
export class User {
  constructor({ id, name, email, password, createdAt }) {
    this.id = id;               // identifiant unique
    this.name = name;           // nom
    this.email = email;         // adresse email
    this.password = password;   // mot de passe
    this.createdAt = createdAt; // date de création (objet Date)
  }

  // Retourne les initiales : "Youness Khamlichi" -> "YK"
  getInitials() {
    const parts = this.name
      .trim()
      .split(/\s+/)               // coupe aux espaces (un ou plusieurs)
      .filter((p) => p.length > 0); // ignore les morceaux vides

    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0][0].toUpperCase();
    // première lettre du premier mot + première lettre du dernier mot
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
}