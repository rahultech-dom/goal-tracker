import { useState } from "react";

function InputBox({ addTask }) {
  const [input, setInput] = useState("");
  const [type, setType] = useState("daily");

  function handleAdd() {
    if (input === "") return;
    addTask(input, type);
    setInput("");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      
      <input
        className="border p-2 rounded-lg flex-1 outline-none focus:ring-2 focus:ring-blue-400"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your goal..."
      />

      <select
        className="border p-2 rounded-lg"
        onChange={(e) => setType(e.target.value)}
      >
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
      </select>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        onClick={handleAdd}
      >
        Add
      </button>

    </div>
  );
}

export default InputBox;