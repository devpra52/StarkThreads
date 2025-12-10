import { useTheme } from '../context/ThemeContext';

const themeOptions = [
  { value: 'light', label: 'Light', icon: '☀️' },
  { value: 'dark', label: 'Dark', icon: '🌙' },
  { value: 'system', label: 'Auto', icon: '💡' },
] as const;

export const ThemeToggle = () => {
  const { themeMode, setThemeMode } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Theme selection">
      {themeOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`theme-toggle__option ${themeMode === option.value ? 'is-active' : ''}`}
          onClick={() => setThemeMode(option.value)}
          aria-pressed={themeMode === option.value}
        >
          <span aria-hidden="true">{option.icon}</span>
          {option.label}
        </button>
      ))}
    </div>
  );
};

