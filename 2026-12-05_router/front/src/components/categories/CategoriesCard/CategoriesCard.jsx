import { useContext } from "react";
import CategoriesAPI from "../CategoriesAPI";
import { AuthContext } from "../../../app/context/AuthContext";
import { Link } from "react-router";

function CategoriesCard({ category, setCategories, setMsg }) {
  const { user } = useContext(AuthContext);

  const onSubmitHandler = async () => {
    if (!confirm("Are you shure")) return;
    const isDeleted = await CategoriesAPI.deleteCategory(category.id);
    if (isDeleted) {
      setCategories((prevCategories) =>
        prevCategories.filter((p) => p.id !== category.id),
      );

      setMsg("Удаление успешно");
    }
  };

  return (
    <>
      <Link to={`/category/${category.id}`}>
        <h2 className="category__heading">{category.name}</h2>
      </Link>

      <p className="category__desc">{category.description}</p>
      {user?.role === "admin" && (
        <button onClick={onSubmitHandler}>Delete</button>
      )}
    </>
  );
}

export default CategoriesCard;
