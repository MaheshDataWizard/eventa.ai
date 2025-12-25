import React, { useEffect } from 'react'
import assets from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const ThemeToggleBtn = () => {
    const { theme, setTheme } = useAppContext();

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = (e) => {
            setTheme(e.matches ? 'dark' : 'light');
        };
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [setTheme]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [theme])
    return (
        <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-1.5 border border-gray-500 dark:border-gray-400 rounded-full hover:scale-110 transition-transform cursor-pointer"
            aria-label="Toggle theme"
        >
            {theme === 'dark' ? (
                <img src={assets.sun_icon} className='w-6 h-6' alt="Light mode" />
            ) : (
                <img src={assets.moon_icon} className='w-6 h-6' alt="Dark mode" />
            )}
        </button>
    )
}

export default ThemeToggleBtn       