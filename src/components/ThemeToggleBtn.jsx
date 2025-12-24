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
        <>
            <button>{
                theme === 'dark' ? <img src={assets.sun_icon} className='size-8.5 p-1.5 border border-gray-500 rounded-full' alt="" /> : <img src={assets.moon_icon} className='size-8.5 p-1.5 border border-gray-500 rounded-full' alt="" />
            }</button>
        </>
    )
}

export default ThemeToggleBtn       