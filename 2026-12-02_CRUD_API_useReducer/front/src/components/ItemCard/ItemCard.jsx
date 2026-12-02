import { useState } from "react";
import { del, update } from "../../api/API";

function ItemCard({ item, dispatch }) {
  const [name, setName] = useState(item.name);
  const [desc, setDesc] = useState(item.description);
  const [price, setPrice] = useState(item.price);

  const [show, setShow] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (name.trim() === "" || desc.trim() === "" || price.trim() === "") {
      alert("Заполни все поля");
      return;
    }
    // reducer(items, { type: "update", payload: updateItem })
    const updateItem = await update(
      { name, price, description: desc },
      item.id,
    );
    // setItems((prevItems) => prevItems.map(pItem => pItem.id === item.id ? updateItem : pItem));
    dispatch({ type: "update", payload: updateItem });
    setShow(false);
  };

  const onDeleteHandler = async () => {
    if (!confirm("Are you shure")) return;

    const result = await del(item.id);
    if (result) {
      // reducer(items, { type: "delete", payload: id })
      //   setItems((prevItems) =>
      //     prevItems.filter((pItem) => pItem.id !== item.id),
      //   );
      dispatch({ type: "delete", payload: item.id });
    }
  };

  return (
    <>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <p>{item.price}</p>

      <button onClick={onDeleteHandler}> Delete</button>
      <button onClick={() => setShow((prev) => !prev)}> Update</button>

      {show && (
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
          <button type="submit">Update!!!!!!!</button>
        </form>
      )}
    </>
  );
}

export default ItemCard;
