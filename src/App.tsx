
import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

interface Todos {
  id: number;
  todo: string;
  completed: boolean;
}

const App = () => {
  const [active, setActive] = useState<string>("All");
  const [newTodo, setNewTodo] = useState<string>("");

  const [todos, setTodos] = useState<Todos[]>(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const submitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newTodo.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        todo: newTodo.trim(),
        completed: false,
      },
    ]);

    setNewTodo("");
  };

  const toggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (active === "Active") return !todo.completed;
    if (active === "Completed") return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen w-full bg-gray-800 text-white flex justify-center items-center px-3 py-6 sm:px-6">
      <div className="w-full max-w-2xl min-h-[85vh] border border-gray-600 px-4 py-5 sm:px-8 sm:py-7 rounded-2xl">
        <h1 className="uppercase text-center font-bold font-poppins text-lg sm:text-xl p-2">
          Todo React + Typescript
        </h1>

        <TodoForm
          active={active}
          setActive={setActive}
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          submitHandler={submitHandler}
        />

        <TodoList
          todos={filteredTodos}
          toggle={toggle}
          deleteTodo={deleteTodo}
        />
      </div>
    </div>
  );
};

export default App;
