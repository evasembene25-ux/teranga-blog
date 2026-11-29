import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import ListeCommentaires from "../components/ListeCommentaires.jsx";
import CommentaireForm from "../components/CommentaireForm.jsx";

export default function Article() {
  const { id } = useParams();

  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    async function chargerArticle() {
      try {
        setChargement(true);
        setErreur(null);

        const [reponseArticle, reponseCommentaires] = await Promise.all([
          fetch(`${API_URL}/posts/${id}`),
          fetch(`${API_URL}/posts/${id}/comments`),
        ]);

        if (!reponseArticle.ok || !reponseCommentaires.ok) {
          throw new Error("Impossible de charger les données.");
        }

        const donneesArticle = await reponseArticle.json();
        const donneesCommentaires = await reponseCommentaires.json();

        setArticle(donneesArticle);
        setCommentaires(donneesCommentaires);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setChargement(false);
      }
    }

    chargerArticle();
  }, [id]);

  function ajouterCommentaire(nouveauCommentaire) {
    setCommentaires((anciens) => [...anciens, nouveauCommentaire]);
  }

  return (
    <section>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <article className="carte">
              <h1>{article.title}</h1>
              <p>{article.body}</p>
            </article>

            <h2>Commentaires</h2>

            <ListeCommentaires commentaires={commentaires} />

            <CommentaireForm onAjouter={ajouterCommentaire} />
          </>
        )}
      </EtatRequete>

      <p>
        <Link to="/articles">← Retour aux articles</Link>
      </p>
    </section>
  );
}