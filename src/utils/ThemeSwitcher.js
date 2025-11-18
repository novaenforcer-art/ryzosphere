import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react'

const ThemeSwitcher = () => {
    const [mounted, setMouunted] = useState(false);
    const {theme, setTheme} = useTheme()

    useEffect(() => {
        setMouunted(true);
    }, [])

    if (!mounted) return null;

    const handleTheme = () => {
        if (theme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }

  return (
    <div>
      <switch
      defaultSelected
      size="lg"
      color='success'
      onClick={handleTheme}
      >

      </switch>
    </div>
  )
}

export default ThemeSwitcher
