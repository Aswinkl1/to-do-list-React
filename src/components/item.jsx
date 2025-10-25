import { Fragment, useState } from "react";
import Input from "./input";
export default function Item({
  items,
  handleDelete,
  handleCheckboxChange,
  handleEdit,
}) {
  const [editInput, setEditInput] = useState("");
  const [editIndex, setEditIndex] = useState(-1);
  function handleEditInput(e) {
    console.log("in the input");
    console.log(e.target.value);
    setEditInput(e.target.value);
  }

  function changeToInput(i, value) {
    setEditInput(value);
    setEditIndex(i);
  }
  return (
    <>
      {items.map((item, i) => {
        return (
          <Fragment key={i}>
            {editIndex != i ? (
              <div className="flex justify-between items-center border border-gray-200 rounded-2xl p-4 mb-3 shadow-sm bg-white hover:shadow-md transition-all duration-200">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    id="todo1"
                    checked={item.isComplete}
                    onChange={(e) => handleCheckboxChange(i, e)}
                    name={i}
                    className=" peer w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 transition"
                  />
                  <span className="text-gray-800 text-base font-medium ">
                    {item.isComplete ? <del>{item.name}</del> : item.name}
                  </span>
                </label>
                <div>
                  <button
                    className="text-green-500 hover:bg-green-100 p-2 rounded-full transition-colors duration-200"
                    aria-label="Delete task"
                    onClick={() => changeToInput(i, item.name)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <title>Edit</title>
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
                      <path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                    </svg>
                  </button>
                  <button
                    className="text-red-500 hover:bg-red-100 p-2 rounded-full transition-colors duration-200"
                    aria-label="Delete task"
                    onClick={() => handleDelete(i)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ) : (
              <Input
                value={editInput}
                handlerForOnClick={(e) => {
                  let a = handleEdit(i, editInput, item.isComplete);
                  if (a == -1) {
                    alert("enter a valid input");
                    return;
                  }
                  console.log(a);
                  setEditIndex(-1);
                  setEditInput("");
                }}
                handlerForOnChange={handleEditInput}
                buttonText={"Edit"}
              />
            )}
          </Fragment>
        );
      })}
    </>
  );
}
