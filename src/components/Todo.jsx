import React, { useReducer, useState } from "react";

function reducerFn(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];

    case "TOGGLE_TODO":
      return state.map((todo, index) =>
        action.payload === index ? { ...todo, status: !todo.status } : todo
      );

    case "DELETE_TODO":
      return state.filter((_, index) => index !== action.payload);

    default:
      return state;
  }
}

const Todo = () => {
  const initialState = [];
  const [state, dispatch] = useReducer(reducerFn, initialState);
  const [form, setForm] = useState({ description: "", status: false });
  const [filter, setFilter] = useState("ALL"); // ALL | ACTIVE | INACTIVE

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    dispatch({ type: "ADD_TODO", payload: form });
    setForm({ description: "", status: false }); // reset form
  };

  // Filtered todos based on selected filter
  const filteredTodos = state.filter((todo) => {
    if (filter === "ACTIVE") return todo.status === true;
    if (filter === "INACTIVE") return todo.status === false;
    return true; // ALL
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo App ✅</h2>

      {/* Input form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter todo..."
        />
        <button type="submit">Add</button>
      </form>

      {/* Filter buttons */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setFilter("ALL")}>All</button>
        <button onClick={() => setFilter("ACTIVE")}>Active</button>
        <button onClick={() => setFilter("INACTIVE")}>Inactive</button>
      </div>

      {/* Todo list */}
      <ul>
        {filteredTodos.map((todo, index) => (
          <li key={index}>
            <span
              style={{
                textDecoration: todo.status ? "line-through" : "none",
                marginRight: "10px",
              }}
            >
              {todo.description}
            </span>
            ({todo.status ? "Active ✅" : "Inactive ❌"})
            <button
              onClick={() => dispatch({ type: "TOGGLE_TODO", payload: index })}
            >
              Toggle
            </button>
            <button
              onClick={() => dispatch({ type: "DELETE_TODO", payload: index })}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
