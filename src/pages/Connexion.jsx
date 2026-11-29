import { useState } from "react";
import { Link } from "react-router";

export default function Connexion() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  function gererConnexion(e) {
    e.preventDefault();

    setErreur("");
    setMessage("");

    if (!email.trim() || !motDePasse.trim()) {
      setErreur("Veuillez remplir tous les champs.");
      return;
    }

    setMessage(
      "Formulaire validé. L'authentification réelle n'est pas encore configurée."
    );
  }

  return (
    <section className="connexion">
      <h1>Connexion</h1>
      <p>Connectez-vous pour accéder à votre espace personnel.</p>

      <form className="carte" onSubmit={gererConnexion}>
        <label htmlFor="email">Adresse e-mail</label>
        <input
          id="email"
          className="champ"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse e-mail"
        />

        <label htmlFor="motDePasse">Mot de passe</label>
        <input
          id="motDePasse"
          className="champ"
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          placeholder="Votre mot de passe"
        />

        {erreur && <p className="message-erreur">{erreur}</p>}
        {message && <p>{message}</p>}

        <button className="bouton" type="submit">
          Se connecter
        </button>
      </form>

      <p>
        <Link to="/">Retour à l'accueil</Link>
      </p>
    </section>
  );
}