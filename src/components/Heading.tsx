import React from 'react'

interface HeadingProps {
    heading: string;
    subheading: string;
}

const Heading = ({ heading, subheading }: HeadingProps) => {
  return (
    <div className=" flex flex-col gap-4 md:gap-8 dark:text-white">
            <h1 className="text-3xl text-center md:text-left lg:text-5xl md:text-4xl">{heading}</h1>
            <span className=" tracking-wide text-center md:text-left
            md:text-md md:w-7/8 lg:w-2/3">
              {subheading}
            </span>
          </div>
  )
}

export default Heading
