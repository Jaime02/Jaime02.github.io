import { Switch } from "@/components/ui/switch";
import MoonIcon from "@/img/MoonIcon";
import SunIcon from "@/img/SunIcon";
import { useEffect, useState } from "react";

export default function ThemeSelector({ label }: { label?: string }) {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const darkActive = storedTheme === "dark" || (!storedTheme && document.documentElement.classList.contains("dark"));
    setIsDark(darkActive);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
    setIsDark(isDark);
  };

  return (
    <label className="flex items-center gap-2">
      <SunIcon className="h-7 w-7 text-current cursor-pointer" />
      <Switch checked={isDark} onCheckedChange={handleToggleTheme} aria-label={label} />
      <MoonIcon className="h-7 w-7 text-current cursor-pointer" />
    </label>
  );
}
