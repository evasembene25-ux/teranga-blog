export default function ListeCommentaires({ commentaires }) {
  if (!commentaires || commentaires.length === 0) {
    return <p className="discret">Aucun commentaire pour le moment.</p>;
  }

  return (
    <div className="liste-commentaires">
      {commentaires.map((commentaire) => (
        <article className="carte" key={commentaire.id}>
          <h3>{commentaire.name}</h3>
          <p className="discret">{commentaire.email}</p>
          <p>{commentaire.body}</p>
        </article>
      ))}
    </div>
  );
}