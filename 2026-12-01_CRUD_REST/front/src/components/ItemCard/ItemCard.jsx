import { useState } from "react";
import "./ItemCard.css";

function ItemCard({ item, setTodos }) {
  const [name, setName] = useState(item.name);
  const [price, setPrice] = useState(item.price);
  const [desc, setDesc] = useState(item.description);

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  /**
   * Delete item from server and state
   * @returns void
   */
  const deleteHandler = async () => {
    // Подтверждаем  удаление
    if (!confirm("Are you shure")) {
      return;
    }
    // запрос на бек (id берем из item ), получаем ответ от сервера (не данные )
    const res = await fetch(`http://localhost:3000/api/items/${item.id}`, {
      method: "DELETE",
    });

    if (res.status === 200) {
      // если на беке удаление выполнилось успешно
      // обновляем состояние
      setTodos(
        (prevTodos) => prevTodos.filter((todoItem) => todoItem.id !== item.id), // для этого оставляем  все элементы кроме элемента с id которое удаляем
      );
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const createdObject = { name, price, description: desc };

    const res = await fetch(`http://localhost:3000/api/items/${item.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(createdObject),
    });

    if (res.status === 200) {
      const data = await res.json();

      // меняем в состоянии обновленный туду на тот, который пришел с бека
      setTodos((prevTodos) =>
        prevTodos.map((todoItem) =>
          todoItem.id === item.id ? data : todoItem,
        ),
      );
      // закрываем форму обновления
      setShowUpdateForm(false);
    }
  };

  return (
    <div className="item">
      <div className="item__name">{item.name}</div>
      <div className="item__price">{item.price}</div>
      <div className="item__description">{item.description}</div>
      <div className="item__delete" onClick={deleteHandler}>
        Delete
      </div>
      <div
        className="item__update"
        onClick={() => setShowUpdateForm((prev) => !prev)}
      >
        Update
      </div>
      {
        // условный рендеринг &&

        // showUpdateForm ? (<> ) : (<>)
        showUpdateForm && (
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
        )
      }
    </div>
  );
}

export default ItemCard;
