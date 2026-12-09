import { useEffect, useState } from "react";
import CategoriesAPI from "../CategoriesAPI";
import CategoriesCard from "../CategoriesCard/CategoriesCard";
import Toast from "../../../widgets/Toast";

function CategoriesList({ categories, setCategories }) {
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    CategoriesAPI.getCategories().then((data) => {
      if (data.success) {
        setCategories(data.data);
       
      } else {
        setError(data.message);
      }
      setLoading(false)
    });
  }, []);

  if (error) return <h2> {error}</h2>;

  if (!categories) return <h2>Нет категорий</h2>;

  if (loading) return <h2>Идет загрузка данных</h2>

  return (
    <div className="categories-list">
      {categories.map((category) => (
        <div className="category" key={category.id}>
          <CategoriesCard
            category={category}
            setCategories={setCategories}
            setMsg={setMsg}
          />
        </div>
      ))}
      <Toast message={msg} onClose={() => setMsg("")} />
    </div>
  );
}

export default CategoriesList;
