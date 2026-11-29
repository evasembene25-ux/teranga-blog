import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    async function chargerAuteurs() {
      try {
        const reponse = await fetch(`${API_URL}/users`);

        if (!reponse.ok) {
          throw new Error("Impossible de récupérer les auteurs.");
        }

        const donnees = await reponse.json();
        setAuteurs(donnees);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setChargement(false);
      }
    }

    chargerAuteurs();
  }, []);

  return (
    <section>
      <h1>Nos auteurs</h1>
      <p>Découvrez les personnes qui partagent leurs articles sur Teranga Blog.</p>

      <EtatRequete chargement={chargement} erreur={erreur}>
        <div className="grille">
          {auteurs.map((auteur) => (
            <article className="carte" key={auteur.id}>
              <h3>{auteur.name}</h3>
              <p>{auteur.username}</p>
              <p>{auteur.email}</p>

              <Link to={`/auteurs/${auteur.id}`}>
                Voir le profil
              </Link>
            </article>
          ))}
        </div>
      </EtatRequete>
    </section>
  );
}