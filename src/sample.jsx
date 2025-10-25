import { useState } from "react";

export default function () {
  const [arr, setArr] = useState([1, 2, 3, 13, 56, 68]);

  function handleAdd() {
    setArr([...arr, 10]);
  }

  function handleDelete() {
    let i = Math.random(arr.length);
    console.log(i);

    let updated = [...arr];
    updated.splice(i, 1);
    setArr(updated);
  }
  console.log("dfdkfhdjhfhj");
  return (
    <>
      <h1>{arr.toString()}</h1>
      <button onClick={handleAdd}>add</button>
      <button onClick={handleDelete}>delete</button>
    </>
  );
}
