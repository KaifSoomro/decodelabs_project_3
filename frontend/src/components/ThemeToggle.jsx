import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`glass-panel ThemeToggle-btn ${className}`}
      aria-label="Toggle theme"
      style={{
        width: '46px',
        height: '46px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        color: 'var(--text-main)',
        transition: 'var(--transition-smooth)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent)';
        e.currentTarget.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--glass-border)';
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {theme === 'light' ? (
        <Moon size={20} style={{ transition: 'transform 0.5s ease', transform: 'rotate(0deg)' }} />
      ) : (
        <Sun size={20} style={{ transition: 'transform 0.5s ease', color: '#fbbf24', transform: 'rotate(180deg)' }} />
      )}
    </button>
  );
};

export default ThemeToggle;
