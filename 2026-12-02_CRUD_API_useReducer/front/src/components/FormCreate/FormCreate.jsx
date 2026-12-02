import { useState } from "react";
import { create } from "../../api/API";

function FormCreate({ dispatch }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (name.trim() === "" || desc.trim() === "" || price.trim() === "") {
      alert("Заполни все поля");
      return;
    }

    const newItem = await create({ name, price, description: desc });
     // reducer(items, { type: "create", payload: newItem })
   //  setItems((prevItems) => [...prevItems, newItem]);
    dispatch({type: "create", payload: newItem})
  };

  return (
    <form onSubmit={onSubmitHandler}>
      <input
        type="text"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="desc"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="text"
        placeholder="price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit">Create</button>
    </form>
  );
}

export default FormCreate;
