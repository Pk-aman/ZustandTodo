import { useState } from "react";
import { nanoid } from "nanoid";
import "./App.css";
import { todoStore } from "./features/store";
import Table from "./table";

function App() {
  const [todos, setTodos] = useState("");
  const store = todoStore();

  const handleAddTodo = (event: React.FormEvent) => {
    event.preventDefault();
    if (todos.trim() === "") return;
    store.addTodo({ id: nanoid(), text: todos, completed: false });
    setTodos("");
  };

  const toggleTodo = (id: string, isCompleted: boolean) => {
    store.toggleTodo(id, isCompleted);
  };

  const deleteTodo = (id: string) => {
    store.deleteTodo(id);
  };

  return (
    <>
      <div className="h-screen w-screen flex justify-center items-center">
        <div>
          <form onSubmit={handleAddTodo}>
            <div className="bg-white p-4 rounded-md">
              <input
                type="text"
                placeholder="Add a todo"
                className="w-full border-2 border-gray-300 rounded-md p-2"
                value={todos}
                onChange={(e) => {
                  setTodos(e.target.value);
                }}
              />
            </div>
          </form>
          {/* item */}
          <div>
            {store.todos.map((todoItem) => (
              <div
                className="mt-4 bg-white p-2 rounded-md flex justify-between items-center"
                key={todoItem.id}
              >
                <div className="w-full">{todoItem.text}</div>
                <input
                  type="checkbox"
                  checked={todoItem.completed}
                  onChange={(e) => toggleTodo(todoItem.id, e.target.checked)}
                />
                <button
                  className=" text-red-500 p-2"
                  onClick={() => deleteTodo(todoItem.id)}
                >
                  x
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Table />
    </>
  );
}

export default App;
