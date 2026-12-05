import { useEffect, useState } from "react";
import CategoriesAPI from "../CategoriesAPI";
import CategoriesCard from "../CategoriesCard/CategoriesCard";
 
function CategoriesList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    CategoriesAPI.getCategories().then((data) => setCategories(data));
  }, []);

  return (
    <div className="categories-list">
      {categories.map((category) => (
        <div className="category" key={category.id}>
          <CategoriesCard category={category} />
        </div>
      ))}
    </div>
  );
}

export default CategoriesList;
