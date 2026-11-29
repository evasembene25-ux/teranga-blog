import { useEffect, useState } from "react";
import { useParams, useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import ListeArticles from "../components/ListeArticles.jsx";

export default function Auteur() {
  const { id } = useParams();

  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const { favoris, setFavoris } = useOutletContext();

  useEffect(() => {
    async function chargerProfil() {
      try {
        setChargement(true);
        setErreur(null);

        const [reponseAuteur, reponseArticles] = await Promise.all([
          fetch(`${API_URL}/users/${id}`),
          fetch(`${API_URL}/posts?userId=${id}`),
        ]);

        if (!reponseAuteur.ok || !reponseArticles.ok) {
          throw new Error("Impossible de récupérer le profil.");
        }

        const donneesAuteur = await reponseAuteur.json();
        const donneesArticles = await reponseArticles.json();

        setAuteur(donneesAuteur);
        setArticles(donneesArticles);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setChargement(false);
      }
    }

    chargerProfil();
  }, [id]);

  function basculerFavori(articleId) {
    setFavoris((actuels) =>
      actuels.includes(articleId)
        ? actuels.filter((favoriId) => favoriId !== articleId)
        : [...actuels, articleId]
    );
  }

  return (
    <section>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <div className="carte">
              <h1>{auteur.name}</h1>
              <p><strong>Nom d'utilisateur :</strong> {auteur.username}</p>
              <p><strong>Email :</strong> {auteur.email}</p>
              <p><strong>Téléphone :</strong> {auteur.phone}</p>
              <p><strong>Site web :</strong> {auteur.website}</p>
              <p><strong>Entreprise :</strong> {auteur.company.name}</p>
            </div>

            <h2>Articles de {auteur.name}</h2>

            <ListeArticles
              articles={articles}
              favoris={favoris}
              onBasculerFavori={basculerFavori}
            />
          </>
        )}
      </EtatRequete>
    </section>
  );
}