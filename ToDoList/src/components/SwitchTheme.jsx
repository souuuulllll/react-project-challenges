import { Moon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";


function SwitchTheme() {
  const lightTheme = useSelector((state) => state.lightTheme);
  const dispatch = useDispatch();
  console.log(lightTheme)
  return (
    <div>
      <button onClick={() => dispatch(toggleTheme())} className='border w-10 h-10 grid place-items-center rounded-3xl'><Moon /></button>
    </div>
     
  );
}

export default SwitchTheme;
