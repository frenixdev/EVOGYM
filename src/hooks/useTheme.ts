import { useEffect, useState } from "react";
type Theme = "light" | "dark";

const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const localTheme = localStorage.getItem("theme");
    return localTheme === "light" || localTheme === "dark"
      ? localTheme
      : "light";
  });

  useEffect(() => {
   document.body.classList.toggle("dark", theme === "dark");
   localStorage.setItem("theme" , theme)
  }, [theme]);

  return {
    theme,
    toggle: () => setTheme((prev) => (prev === "light" ? "dark" : "light")),
    setTheme
  } as const;
};
export default useTheme;
