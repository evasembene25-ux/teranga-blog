import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import ListeArticles from "../components/ListeArticles.jsx";
import EtatRequete from "../components/EtatRequete.jsx";

export default function Accueil() {
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const { favoris, setFavoris } = useOutletContext();

  useEffect(() => {
    async function chargerArticles() {
      try {
        setChargement(true);
        setErreur(null);

        const reponse = await fetch(`${API_URL}/posts?_limit=6`);

        if (!reponse.ok) {
          throw new Error("Impossible de récupérer les articles.");
        }

        const donnees = await reponse.json();
        setArticles(donnees);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setChargement(false);
      }
    }

    chargerArticles();
  }, []);

  function basculerFavori(id) {
    setFavoris((actuels) =>
      actuels.includes(id)
        ? actuels.filter((favoriId) => favoriId !== id)
        : [...actuels, id]
    );
  }

  return (
    <section>
      <div className="accueil-hero">
        <h1>Bienvenue sur Teranga Blog</h1>
        <p>
          Découvrez des articles, partagez vos idées et explorez
          de nouvelles histoires.
        </p>
      </div>

      <h2>Nos derniers articles</h2>

      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articles}
          favoris={favoris}
          onBasculerFavori={basculerFavori}
        />
      </EtatRequete>
    </section>
  );
}