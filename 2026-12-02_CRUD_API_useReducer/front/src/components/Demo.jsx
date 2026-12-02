import React, { useEffect, useState } from "react";

function Demo() {
  const [count, setCount] = useState(0);
  const [stable, setStable] = useState(0);
  console.log("Demo component render, count = ", count);

  useEffect(() => {
    console.log("useEffect №1 Работает только на монтированиии ");
  }, []); // [] - пустой массив записимостей

  useEffect(() => {
    console.log(
      "useEffect №2 Работает только на монтированиии и на обнолении состояния count ",
    );
  }, [count]); // [count]

  useEffect(() => {
    console.log(
      "useEffect №3 Работает только на монтированиии и на обнолении состояния stable ",
    );
  }, [stable]); // [stable]

  useEffect(() => {
    console.log("useEffect №4 Работает на любой update  и mount");
  });

  useEffect(() => {
    return () => {} // на unmount (функция очистки )
  }, [])

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => {
        console.log("=======Нажал на + 1=========");
        setCount((prev) => prev + 1)
      }}>+</button>
    </div>
  );

  //  useEffect()
}

export default Demo;
