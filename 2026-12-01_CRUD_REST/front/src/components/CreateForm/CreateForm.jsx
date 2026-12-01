import { useState } from "react";
import "./CreateForm.css";

function CreateForm({ setTodos }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (name.trim() === "") {
      alert("Name empty");
      return;
    }
    const createdObject = { name, price, description: desc };

    const res = await fetch("http://localhost:3000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(createdObject),
    });

    // обработка ошибок
    if (res.status != 201) {
      alert(res.statusText);
      return;
    } else {
      const data = await res.json();
      setTodos((prev) => [...prev, data]);
      // успешно создано
      // TODO
      // очистка
      setName("");
      setPrice("");
      setDesc("");
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="create-form">
      <label htmlFor="name">Name</label>
      <input
        type="text"
        placeholder="name"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>

      <label htmlFor="price">Price</label>
      <input
        type="number"
        placeholder="price"
        id="price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      ></input>

      <label htmlFor="description">Description</label>
      <input
        type="text"
        placeholder="description"
        id="description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      ></input>

      <button type="submit">Create</button>
    </form>
  );
}

export default CreateForm;
