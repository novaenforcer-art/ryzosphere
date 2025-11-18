import { spawn } from 'child_process'
import React from 'react'

interface ListProps {
    items: string[]
}

const List = ({ items }: ListProps) => {
  return (
    <div className='flex items-center justify-center'>
      <div className="grid grid-cols-1 w-1/2 md:w-full md:grid-cols-4 gap-8 lg:text-xl text-[var(--dark-brown)] font-semibold md:text-sm dark:text-white">
        {items.map((item, index) => (
          <span
            key={index}
            className={`${index === 0 ? "border-b-2  py-2 flex justify-center md:justify-start md:pr-8" : ""} 
                        ${index > 0 ? "hidden md:block md:py-2" : ""}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}


export default List
