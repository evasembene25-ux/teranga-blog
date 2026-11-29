
import { Link } from "react-router";

export default function ArticleCard({
  article,
  estFavori = false,
  onBasculerFavori,
}) {
  return (
    <article className="carte carte-article">
      <h3>{article.title}</h3>

      <p>{article.body}</p>

      <Link to={`/articles/${article.id}`}>
        Lire l'article
      </Link>

      <button
        className="bouton"
        onClick={() => onBasculerFavori?.(article.id)}
      >
        {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
      </button>
    </article>
  );
}
