import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import ListeArticles from "../components/ListeArticles.jsx";
import EtatRequete from "../components/EtatRequete.jsx";
import BarreRecherche from "../components/BarreRecherche.jsx";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const { favoris, setFavoris } = useOutletContext();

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

  const articlesFiltres = articles.filter((article) =>
    article.title.toLowerCase().includes(recherche.toLowerCase())
  );

  function basculerFavori(id) {
    setFavoris((actuels) =>
      actuels.includes(id)
        ? actuels.filter((favoriId) => favoriId !== id)
        : [...actuels, id]
    );
  }

  return (
    <section>
      <h1>Tous les articles</h1>

      <BarreRecherche
  valeur={recherche}
  onChangement={setRecherche}
/>

      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articlesFiltres}
          favoris={favoris}
          onBasculerFavori={basculerFavori}
        />
      </EtatRequete>
    </section>
  );
}