
import SwitchTheme from "./SwitchTheme"


function NavBar() {
  return (
    <div className="flex justify-between pb-4">
        <div className="">
            <h2>My Tasks</h2>
            <p>active tasks</p>
        </div>

       <SwitchTheme/>
        {/* <button><Sun /></button> */}
    </div>
  )
}

export default NavBar