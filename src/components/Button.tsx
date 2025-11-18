import React from 'react'

interface ButtonProps {
    text: string;
    color: string;
    className?:string
}

const Button = ({text, color, className}: ButtonProps) => {
  return (
    <div
    style={{ backgroundColor: color }}
    className={`text-white px-4 py-2 rounded-full cursor-pointer ${className}`}>
      {text}
    </div>
  )
}

export default Button
