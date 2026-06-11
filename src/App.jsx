import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  // CREATE
  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  // UPDATE
  const saveEdit = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editId ? { ...todo, text: task } : todo
      )
    );

    setTask("");
    setEditId(null);
  };

  // DELETE
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  // เตรียมแก้ไขข้อมูล
  const editTodo = (todo) => {
    setTask(todo.text);
    setEditId(todo.id);
  };

  return (
    <div className="container">
      <h1>Todo List CRUD App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="เพิ่มงาน..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        {editId ? (
          <button onClick={saveEdit}>Update</button>
        ) : (
          <button onClick={addTodo}>Add</button>
        )}
      </div>

      {/* READ */}
      <ul>
        {todos.length === 0 ? (
          <p>ไม่มีรายการงาน</p>
        ) : (
          todos.map((todo) => (
            <li key={todo.id}>
              <span>{todo.text}</span>

              <div>
                <button onClick={() => editTodo(todo)}>
                  Edit
                </button>

                <button onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;