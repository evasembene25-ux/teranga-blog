
import ArticleCard from "./ArticleCard.jsx";

export default function ListeArticles({
  articles,
  favoris = [],
  onBasculerFavori,
}) {
  if (!articles || articles.length === 0) {
    return <p className="discret">Aucun article disponible.</p>;
  }

  return (
    <div className="grille">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={favoris.includes(article.id)}
          onBasculerFavori={onBasculerFavori}
        />
      ))}
    </div>
  );
}
