
import Input from "./components/Input"
import List from "./components/List"
import NavBar from "./components/NavBar"
import TaskList from "./components/TaskList"


function App() {
  return (
    <div className="p-4">
      <NavBar/>
      <hr className="border-gray-300 " />
      <List/>
      <Input/>
      <TaskList/>
    </div>
  )
}

export default App