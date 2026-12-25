import { useEffect, useState } from 'react';
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    const saved = localStorage.getItem('pras-theme');
    const initial =
      current === 'dark' ||
      saved === 'dark' ||
      (!current &&
        !saved &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDark(initial);
    document.documentElement.dataset.theme = initial ? 'dark' : 'light';
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    localStorage.setItem('pras-theme', next ? 'dark' : 'light');
  }


  return (
    <button
      type='button'
      onClick={toggle}
      className='rounded-full border border-stone-300 px-3 py-2 text-sm'
    >
      {dark ? '☀ Light' : '☾ Dark'}
    </button>
  );
}
