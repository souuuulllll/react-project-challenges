import { useState } from "react";
import { useDispatch } from "react-redux";
import { addList } from "../redux/inputSlice";

function Input() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      addList({
        id: crypto.randomUUID(),
        task,
        isDone: false,
      }),
    );
    setTask("");
  };
  return (
    <div>
      <form className="flex gap-3" onSubmit={handleSubmit}>
        <input
          type="text"
          className="w-full border border-blue-600 rounded-3xl px-4 focus-visible:outline-1 focus-visible:outline-blue-900"
          placeholder="Add Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button
          className="border border-blue-400 px-4 py-1 bg-blue-400 rounded-3xl text-white"
          type="submit"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default Input;
