import { useState } from "react";

export default function CommentaireForm({ onAjouter }) {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function gererSoumission(e) {
    e.preventDefault();

    if (!nom.trim() || !message.trim()) {
      setErreur("Veuillez remplir tous les champs.");
      return;
    }

    onAjouter({
      id: Date.now(),
      name: nom,
      email: "Visiteur",
      body: message,
    });

    setNom("");
    setMessage("");
    setErreur("");
  }

  return (
    <form onSubmit={gererSoumission}>
      <h3>Ajouter un commentaire</h3>

      <label htmlFor="nom">Votre nom</label>
      <input
        id="nom"
        className="champ"
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <label htmlFor="message">Votre commentaire</label>
      <textarea
        id="message"
        className="champ"
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {erreur && <p className="message-erreur">{erreur}</p>}

      <button className="bouton" type="submit">
        Publier le commentaire
      </button>
    </form>
  );
}