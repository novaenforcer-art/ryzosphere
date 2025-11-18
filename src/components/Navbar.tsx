import Link from 'next/link'
import Button from './Button'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
  return (
    <div className='bg-white absolute top-10 left-1/2 -translate-x-1/2 w-[90%] z-50 p-4 rounded-full dark:bg-black '>
        <div className='flex items-center justify-between dark:text-white'>
            <h1 className='text-sm font-semibold md:px-12 md:text-lg'>The Ryzosphere</h1>
            <div className='hidden gap-8 text-xs items-center justify-center md:flex'>
                <Link href="/">How it works</Link>
                <Link href="/">AI Matching</Link>
                <Link href="/">About Us</Link>
                <Link href="/">Sign Up</Link>
                <Button text='Login' color='var(--color-login)'/>
            </div>
            <ThemeToggle />
            <Button text='Login' color='var(--color-login)' className='md:hidden'/>
        </div>
    </div>
  )
}

export default Navbar
