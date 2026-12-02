import { useEffect, useReducer, useState } from "react";

import "./App.css";
import { getAll } from "./api/API";
import FormCreate from "./components/FormCreate/FormCreate";
import ItemsList from "./components/ItemsList/ItemsList";
import reducer from "./store/itemReducer";

function App() {
  //const [items, setItems] = useState([]);

  const [items, dispatch] = useReducer(reducer, [])
  console.log(items);

  useEffect(() => {
   // reducer(items, { type: "load", payload: data })
    getAll().then((data) => dispatch({type: "load", payload: data}));


  }, []);

  return (
    <>
      <FormCreate dispatch={dispatch} />
      <ItemsList items={items} dispatch={dispatch} />
    </>
  );
}

export default App;
