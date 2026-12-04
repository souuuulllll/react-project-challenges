import { useSelector } from "react-redux";

function TaskList() {
  const lists = useSelector((state) => state.lists);

  return (
    <>
      <ul className="mt-4 grid gap-4">
        {lists.map((list) => (
          <li className="border rounded-lg border-gray-400 py-2 px-4">
            <span className="flex items-center gap-2">
              <input type="checkbox" className="appearance-none border border-gray-600 w-3 h-3 rounded-4xl checked:bg-green-400 "></input>
               <p className="line-through">{list.task}</p> 
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TaskList;
