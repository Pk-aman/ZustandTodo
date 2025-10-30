import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

type Actions = {
  addTodo: (todoItem: TodoItem) => void;
  toggleTodo: (id: string, isCompleted: boolean) => void;
  deleteTodo: (id: string) => void;
};

type States = {
  todos: Array<TodoItem>;
};

export const todoStore = create<States & Actions>()(
  devtools(
    persist(
      (set) => ({
        todos: [],
        addTodo: (todoItem: TodoItem) =>
          set((state) => ({ todos: [todoItem, ...state.todos] })),
        toggleTodo: (id: string, isCompleted: boolean) =>
          set((state) => ({
            todos: state.todos.map((todo: TodoItem) =>
              todo.id === id ? { ...todo, completed: isCompleted } : todo
            ),
          })),
        deleteTodo: (id: string) =>
          set((state) => ({
            todos: state.todos.filter(
              (todoItem: TodoItem) => todoItem.id !== id
            ),
          })),
      }),
      { name: "todos" }
    )
  )
);
