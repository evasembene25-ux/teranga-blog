import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import ListeArticles from "../components/ListeArticles.jsx";
import EtatRequete from "../components/EtatRequete.jsx";

export default function Favoris() {
  const { favoris, setFavoris } = useOutletContext();

  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    async function chargerArticles() {
      try {
        const reponse = await fetch(`${API_URL}/posts`);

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

  const articlesFavoris = articles.filter((article) =>
    favoris.includes(article.id)
  );

  function basculerFavori(id) {
    setFavoris((actuels) =>
      actuels.filter((favoriId) => favoriId !== id)
    );
  }

  return (
    <section>
      <h1>Mes articles favoris</h1>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {articlesFavoris.length === 0 ? (
          <p className="discret">
            Vous n'avez pas encore ajouté d'article aux favoris.
          </p>
        ) : (
          <ListeArticles
            articles={articlesFavoris}
            favoris={favoris}
            onBasculerFavori={basculerFavori}
          />
        )}
      </EtatRequete>
    </section>
  );
}