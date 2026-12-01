import { useEffect, useState } from "react";

import "./App.css";
import ItemCard from "./components/ItemCard/ItemCard";
import CreateForm from "./components/CreateForm/CreateForm";

function App() {
  const [todos, setTodos] = useState([]); // todo = []

  useEffect(() => {
    console.log("Mount");
    loadData();
  }, []); // [] - монтировании
  // [todos] - при Update состояния и при монтировании
  //___ монтирование и при update компонента

  async function loadData() {
    const res = await fetch("http://localhost:3000/api/items"); // получаем ответ от сервера
    const data = await res.json(); // читаем массив карточек из ответа сервеа
    console.log(data);
    setTodos(data); // заносим их в состояние
  }

  return (
    <>
      <CreateForm setTodos={setTodos} />

      {todos.map((item) => (
        <div key={item.id}>
          <ItemCard item={item} setTodos={setTodos} />
        </div>
      ))}
    </>
  );
}

export default App;
