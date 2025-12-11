import { MdOutlineLightMode } from "react-icons/md";
import { CiDark } from "react-icons/ci";
import useTheme from "../../../hooks/useTheme";

const ThemeMode = () => {
  const { theme, setTheme } = useTheme();
  const buttonClass = "flex  items-center justify-center gap-2 rounded-md py-1 px-2 font-semibold  cursor-pointer ";
  return (
    <div className="bg-theme-bg flex items-center justify-between p-1 rounded-md">
      <button
        className={`${theme === "light" ? "bg-theme-surface text-theme-active-text ": "text-theme-text"} ${buttonClass}   ` }
        onClick={() => setTheme("light")}
      >
        <MdOutlineLightMode />
        light
      </button>
      <button
        className={` ${buttonClass} ${theme === "dark" ?"bg-theme-surface  text-theme-active-text": "text-theme-text"}  ` }
        onClick={() => setTheme("dark")}
      >
        <CiDark />
        Dark
      </button>
    </div>
  );
};

export default ThemeMode;
