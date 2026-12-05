function CategoriesCard({ category }) {
  return (
    <>
      <h2 className="category__heading">{category.name}</h2>
      <p className="category__desc">{category.description}</p>
    </>
  );
}

export default CategoriesCard;
