
import React from "react";
import { IoDocumentTextOutline } from "react-icons/io5";

interface TodoFormProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
  newTodo: string;
  setNewTodo: React.Dispatch<React.SetStateAction<string>>;
  submitHandler: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const TodoForm = ({
  active,
  setActive,
  newTodo,
  setNewTodo,
  submitHandler,
}: TodoFormProps) => {
  const buttons = ["All", "Active", "Completed"];

  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:gap-5 my-5 border-b border-gray-500 pb-4">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => setActive(btn)}
            className={`px-2 py-2 sm:px-6 rounded-xl font-poppins text-sm sm:text-base active:scale-95 cursor-pointer transition-all duration-200 ${
              btn === active
                ? "bg-blue-700 shadow-white shadow-md"
                : "bg-blue-700/60 text-gray-300"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>

      <div className="my-5">
        <form onSubmit={submitHandler} className="flex gap-2 sm:gap-4">
          <div className="relative flex-1 min-w-0 px-3 sm:px-5 border border-gray-500 rounded-xl flex items-center">
            <IoDocumentTextOutline className="text-xl shrink-0 mr-2" />
            <input
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              className="w-full min-w-0 h-11 outline-none bg-transparent text-sm sm:text-base"
              type="text"
              placeholder="Write your todo"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-700 px-4 sm:px-8 py-2 rounded-xl font-poppins active:scale-95 cursor-pointer text-sm sm:text-base"
          >
            Add
          </button>
        </form>
      </div>
    </>
  );
};

export default TodoForm;
