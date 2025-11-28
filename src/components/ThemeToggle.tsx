"use client";

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [dark, setDark] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('theme');
    if (saved) {
      const isDark = saved === 'dark';
      setDark(isDark);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  if (!mounted) {
    return <button className="btn" aria-label="Toggle theme" disabled>⚙️</button>;
  }

  return (
    <button onClick={toggle} className="btn" aria-label="Toggle theme" title="Toggle theme">
      {dark ? '🌙' : '☀️'}
    </button>
  );
}
