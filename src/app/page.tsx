import React from 'react'

const page = () => {
  return (
    <div><div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
  <div>
    <img className="size-48 shadow-xl rounded-md" alt="" src="flowers.jpeg" />
  </div>
  <div className="flex items-center md:items-start">
    <span className="text-2xl font-medium">Rafia Naz</span>
    <span className="font-medium text-sky-500">Flowers</span>
    <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
      <span>assignment no 2</span>
      <span>·</span>
      <span>2026</span>
    </span>
  </div>
</div></div>
  )
}

export default page