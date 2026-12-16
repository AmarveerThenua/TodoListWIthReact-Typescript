import { IoDocumentTextOutline } from "react-icons/io5";
import React, { useState } from "react"

interface Buttons {
  name: string;
}

interface Todos {
  id: number,
  todo: string;
  completed: boolean
}

const App = () => {
  const [active, setActive] = useState<string>("All")
  const [newTodo, setNewTodo] = useState<string>("")
  const [todos, setTodos] = useState<Todos[]>([])

  const submitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!newTodo.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        todo: newTodo.trim(),
        completed: false,
      }
    ])
    setNewTodo("")
  }

  const toggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  };

  const buttons: Buttons[] = [
    {
      name: "All",
    },
    {
      name: "Active",
    },
    {
      name: "Completed",
    }
  ]




  return (
    <div className="h-screen w-full bg-gray-800 text-white flex justify-center items-center overflow-hidden">
      <div className="min-h-[90%] w-[50%] border border-gray-600 px-10 py-5 rounded-2xl">
        <div>
          <h1 className="uppercase text-center font-bold font-poppins p-2">Todo React + Typescript</h1>
        </div>
        <div className="flex justify-between my-4 border-b border-gray-500 pb-3">
          {buttons.map((btn) => (
            <button key={btn.name} onClick={() => {
              setActive(btn.name)
            }} className={`bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2   active:scale-95 cursor-pointer ${btn.name === active ? "shadow-white shadow-md" : "text-gray-400"
              }
              `}>{btn.name}</button>
          ))}


        </div>
        <div className="my-5">
          <form onSubmit={submitHandler} className="flex justify-between">
            <div className=" relative w-[80%] px-10 border border-gray-500 rounded-xl">
              <input
                value={newTodo}
                onChange={(e) => {
                  setNewTodo(e.target.value)
                }}
                className="w-full h-full outline-none"
                type="text"
                placeholder="Write your todo"
              />
              <div className="absolute top-1/2 left-3 -translate-y-1/2 h-full font-bold flex items-center">

                <IoDocumentTextOutline className="text-xl" />
              </div>
            </div>
            <button type="submit"
              className="bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2 active:scale-95 cursor-pointer shadow-white active:shadow-md ">Add</button>
          </form>
        </div>
        <div className="my-10 flex flex-col gap-3 overflow-hidden">
          {todos.map((todo) => (
            <div key={todo.id} className="flex justify-between items-center">
              <div>
                <form>
                  <input
                    checked={todo.completed}
                    type="checkbox"
                    onChange={({ }) => {
                      toggle(todo.id)
                    }}
                  />
                </form>
              </div>
              <div className=" w-[60%]">
                <h1 className={`text-center font-semibold text-lg ${todo.completed && "line-through text-gray-500"
                  }`}>{todo.todo}</h1>
              </div>
              <div>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="px-6 py-1 bg-red-500 rounded-xl font-medium cursor-pointer shadow-red-300 active:shadow-2xl active:scale-97">Delete</button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default App
