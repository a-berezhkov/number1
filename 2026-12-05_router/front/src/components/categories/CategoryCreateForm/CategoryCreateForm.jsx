import { useState } from "react";
import CategoriesAPI from "../CategoriesAPI";

function CategoryCreateForm({ setCategories }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Нет нормальной валидации !!!!!!
    const data = await CategoriesAPI.createCategory(name, description);
    setCategories((prevCategories) => [...prevCategories, data]);
  };

  return (
    <form onSubmit={onSubmitHandler}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
        <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></input>
      <button> Create</button>
    </form>
  );
}

export default CategoryCreateForm;
