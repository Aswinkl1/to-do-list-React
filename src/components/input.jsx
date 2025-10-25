import { useState } from "react";

export default function Input({
  value,
  handlerForOnClick,
  handlerForOnChange,
  buttonText,
}) {
  return (
    <>
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl shadow-sm p-3 mb-5 hover:shadow-md transition-all duration-200">
        <input
          type="text"
          value={value}
          name="task"
          onChange={handlerForOnChange}
          placeholder="Add a new task..."
          className="flex-1 outline-none bg-transparent text-gray-800 placeholder-gray-400 text-base px-2"
        />
        <button
          onClick={handlerForOnClick}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-xl transition-all duration-200 shadow-sm"
        >
          {buttonText}
        </button>
      </div>
    </>
  );
}
