'use client'

import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()

    return (
        <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="text-white cursor-pointer bg-black px-4 py-2 rounded-xl md:text-sm dark:bg-white dark:text-black"
        >
            Toggle
        </button>
    )
}