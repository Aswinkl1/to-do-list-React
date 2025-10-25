import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Item from "./components/item";
import Input from "./components/input";
function App() {
  const [task, setTask] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  function handleInput(e) {
    setTaskInput(e.target.value);
  }

  // function handleEdit(i) {
  //   console.log(task[i]);
  //   setTaskInput(task[i].name);
  //   deleteItem(i);
  // }

  function handleEdit(i, value, isComplete) {
    if (!value.trim()) return -1;
    console.log(i);
    let updatedTask = [...task];
    let obj = {};
    obj.name = value;
    obj.isComplete = isComplete;
    updatedTask[i] = obj;

    setTask(updatedTask);
  }

  function addTask() {
    if (taskInput.trim() == "") {
      setTaskInput("");
      return;
    }

    let obj = {};
    obj.name = taskInput;
    obj.isComplete = false;
    setTask((t) => [...t, obj]);
    setTaskInput("");
  }

  function handleCheckboxChange(i, e) {
    let updatedItems = [...task];
    console.log(i);
    updatedItems[i].isComplete = e.target.checked;
    setTask(updatedItems);
  }
  function deleteItem(index) {
    let updatedItems = task.filter((_, i) => i != index);
    setTask(updatedItems);
  }

  return (
    <>
      <h1 className="text-4xl font-extrabold mb-8 text-center bg-gradient-to-r from-white to-white bg-clip-text text-transparent">
        To-Do List
      </h1>

      <Input
        value={taskInput}
        handlerForOnClick={addTask}
        handlerForOnChange={handleInput}
        buttonText={"Add"}
      />
      <Item
        items={task}
        handleDelete={deleteItem}
        handleCheckboxChange={handleCheckboxChange}
        handleEdit={handleEdit}
      />
    </>
  );
}

export default App;
