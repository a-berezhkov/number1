import { useEffect, useState } from "react";
import CategoriesAPI from "../CategoriesAPI";
import CategoriesCard from "../CategoriesCard/CategoriesCard";
import Toast from "../../../widgets/Toast";
 
function CategoriesList({categories, setCategories}) {

   const [msg, setMsg] = useState("") 


  useEffect(() => {
    CategoriesAPI.getCategories().then((data) => setCategories(data));
  }, []);

  return (
    <div className="categories-list">
      {categories.map((category) => (
        <div className="category" key={category.id}>
          <CategoriesCard category={category} setCategories={setCategories} setMsg={setMsg} />
        </div>
      ))}
       <Toast message={msg} onClose={() => setMsg("")} />
    </div>
  );
}

export default CategoriesList;
