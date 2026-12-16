
interface Todos {
  id: number;
  todo: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todos[];
  toggle: (id: number) => void;
  deleteTodo: (id: number) => void;
}

const TodoList = ({ todos, toggle, deleteTodo }: TodoListProps) => {
  return (
    <div className="my-8 flex flex-col gap-3">
      {todos.length === 0 ? (
        <p className="text-center text-gray-400 py-10 text-sm sm:text-base">
          No todos found!
        </p>
      ) : (
        todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center gap-3 sm:gap-5 border border-gray-600 rounded-xl px-3 py-3 sm:px-5"
          >
            <input
              checked={todo.completed}
              type="checkbox"
              onChange={() => toggle(todo.id)}
              className="w-5 h-5 shrink-0 cursor-pointer accent-blue-500"
            />

            <div className="flex-1 min-w-0">
              <h1
                className={`font-semibold text-sm sm:text-lg wrap-break-word ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-white"
                }`}
              >
                {todo.todo}
              </h1>
            </div>

            <button
              onClick={() => deleteTodo(todo.id)}
              className="px-3 sm:px-6 py-2 bg-red-500 rounded-lg font-medium text-xs sm:text-sm shrink-0 cursor-pointer active:scale-95"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoList;
