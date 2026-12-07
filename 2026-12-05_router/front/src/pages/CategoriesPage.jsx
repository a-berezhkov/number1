import CategoryCreateForm from "../components/categories/CategoryCreateForm/CategoryCreateForm";
import CategoriesList from "../components/categories/CategoriesList/CategoriesList";
import { AuthContext } from "../app/context/AuthContext";
import { useContext, useState } from "react";
 

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  
  const { user } = useContext(AuthContext);

  return (
    <>
      <h1>Категории </h1>
     
      {user?.role === "admin" && (
        <CategoryCreateForm setCategories={setCategories} />
      )}

      <CategoriesList categories={categories} setCategories={setCategories} />
    </>
  );
}

export default CategoriesPage;
