import { useContext, useState } from "react";
import CategoriesAPI from "../CategoriesAPI";
import { AuthContext } from "../../../app/context/AuthContext";

function CategoryCreateForm() {
  const [name, setName] = useState("");

  const {user} = useContext(AuthContext)

  const onSubmitHandler = async(e) => {
    e.preventDefault()

    // Нет нормальной валидации !!!!!!
    const data = await CategoriesAPI.createCategory(name, user?.accessToken)
    console.log(data);
    // ЭТИ данные положить в состояние 
    

  }

  return (
    <form onSubmit={onSubmitHandler}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}></input>
      <button> Create</button>
    </form>
  );
}

export default CategoryCreateForm;
