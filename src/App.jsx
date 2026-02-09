import { useState } from "react";
import Header from "./components/Header";
import TodoInput from "./components/Todoinput";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // appreciation states
  const [message, setMessage] = useState("");
  const [showHearts, setShowHearts] = useState(false);

  // add task
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  // delete task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // toggle complete + appreciation
  const toggleComplete = (id) => {
    const messages = [
      "So proud of you 💕",
      "You did amazing ✨",
      "Little wins matter 🌸",
      "Task conquered 👑",
      "Keep going, queen 💗",
    ];

    setTodos(
      todos.map((todo) => {
        if (todo.id === id && !todo.completed) {
          setMessage(messages[Math.floor(Math.random() * messages.length)]);
          setShowHearts(true);

          setTimeout(() => {
            setMessage("");
            setShowHearts(false);
          }, 2000);
        }

        return todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo;
      })
    );
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <TodoInput addTodo={addTodo} />

      <p className="progress-text">
        {todos.filter((t) => t.completed).length} of {todos.length} tasks completed 🌷
      </p>

      {message && <div className="appreciation">{message}</div>}
      {showHearts && <div className="hearts">💖 ✨ 💕 🌸 💗</div>}

      <div className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
