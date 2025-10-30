# Zustand Todo App

A simple Todo application built with React, TypeScript, and **Zustand** for state management. This project serves as a learning example to understand how Zustand works as a lightweight alternative to Redux.

## 🎯 Purpose

This is a small educational project designed to demonstrate the core concepts of **Zustand**, a small, fast, and scalable state management solution for React applications.

## ✨ Features

- ✅ Add new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Persistent storage (todos persist across browser sessions)
- ✅ Clean, responsive UI with Tailwind CSS
- ✅ TypeScript for type safety

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server
- **nanoid** - Unique ID generation

## 📁 Project Structure

```
src/
├── features/
│   └── store.ts          # Zustand store configuration
├── App.tsx               # Main application component
├── table.tsx             # Additional component (product table demo)
├── main.tsx              # React app entry point
└── ...
```

## 🧠 Zustand Implementation

### Store Setup (`src/features/store.ts`)

The Zustand store demonstrates key concepts:

- **State definition**: Todo items array
- **Actions**: Add, toggle, and delete operations
- **Middleware**:
  - `persist` - Saves state to localStorage
  - `devtools` - Enables Redux DevTools integration
- **TypeScript**: Fully typed store interface

```typescript
export const todoStore = create<States & Actions>()(
  devtools(
    persist(
      (set) => ({
        todos: [],
        addTodo: (todoItem: TodoItem) =>
          set((state) => ({ todos: [todoItem, ...state.todos] })),
        // ... other actions
      }),
      { name: "todos" }
    )
  )
);
```

### Usage in Components

```typescript
function App() {
  const store = todoStore();

  // Access state
  const todos = store.todos;

  // Call actions
  store.addTodo({ id: nanoid(), text: "New todo", completed: false });
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd ZustandTodo
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎓 Learning Objectives

This project helps you understand:

1. **Zustand Basics**: How to create and use a Zustand store
2. **State Management**: Managing application state without Redux complexity
3. **Middleware**: Using persist and devtools middleware
4. **TypeScript Integration**: Typing your store and actions
5. **React Integration**: Consuming store in React components

## 🔍 Key Zustand Concepts Demonstrated

- **Simple API**: No boilerplate compared to Redux
- **Immutable Updates**: Using `set` function for state updates
- **Middleware**: Enhancing store with additional functionality
- **TypeScript Support**: Full type safety
- **Persistence**: Automatic localStorage integration
- **DevTools**: Debug state changes with Redux DevTools

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment with additional Zustand features like:

- Subscriptions
- Slices
- Computed values
- Multiple stores

## 📚 Resources

- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
