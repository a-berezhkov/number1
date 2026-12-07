import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import CategoriesAPI from "../components/categories/CategoriesAPI";

function CategoryDetailPage() {
  const [category, setCategory] = useState(null);

  const { slonId } = useParams();

  useEffect(() => {
    if (slonId) {
      CategoriesAPI.getCategory(slonId).then((data) => {
        setCategory(data);
      });
    }
  }, [slonId]);

  return (
    <div>
      {category && (
        <>
          <h1> {category.name}</h1>
          <h2> ID {category.id}</h2>
        </>
      )}
    </div>
  );
}

export default CategoryDetailPage;
