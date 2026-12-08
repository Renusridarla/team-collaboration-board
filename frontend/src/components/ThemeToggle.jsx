import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle Theme"
      title={`Switch to ${isLight ? 'Dark' : 'Light'} Mode`}
      className="btn-secondary flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
    >
      {isLight ? <Moon size={15} /> : <Sun size={15} className="text-amber-400" />}
    </button>
  );
}
