import { useState } from "react";

function TodoList() { 
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  const handleAdd = () => {
    if (!text.trim()) return;

    let updated = [...items];

    if (editIndex >= 0) {
      updated[editIndex] = text;
      setEditIndex(-1);
    } else {
      updated.push(text);
    }

    setItems(updated);
    setText("");
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setText(items[index]);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-80">

        <h2 className="text-xl font-bold text-center mb-4">
          Todo App
        </h2>

        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter task"
            className="flex-1 border p-2 rounded"
          />

          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-3 rounded hover:bg-blue-600"
          >
            {editIndex >= 0 ? "Update" : "Add"}
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {items.length === 0 && (
            <p className="text-gray-400 text-center">No tasks</p>
          )}

          {items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center bg-gray-50 p-2 rounded"
            >
              <span>
                {i + 1}. {item}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(i)}
                  className="text-green-500"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(i)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default TodoList;