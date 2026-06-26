"use client";
import { useTheme } from "next-themes";
import { CiLight } from "react-icons/ci";
import { MdDarkMode, MdOutlineDarkMode } from "react-icons/md";
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {theme === "dark" ? (
        <div>
          <CiLight />
        </div>
      ) : (
        <div>
          <MdOutlineDarkMode />
        </div>
      )}
    </button>
  );
}
