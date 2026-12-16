import { useState } from "react"

const App = () => {
  const [active,setActive] = useState<string>("all")
  return (
    <div className="h-screen w-full bg-gray-800 text-white flex justify-center items-center">
      <div className="min-h-[90%] w-[50%] border border-gray-600 px-10 py-5 rounded-2xl">
        <div>
          <h1 className="uppercase text-center font-bold font-poppins p-2">Todo React + Typescript</h1>
        </div>
        <div className="flex justify-between my-4 border-b border-gray-500 pb-3">
          <button className="bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2 shadow-white  active:shadow-md active:scale-95 cursor-pointer">All</button>
          <button className="bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2 shadow-white  active:shadow-md active:scale-95 cursor-pointer">Active</button>
          <button className="bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2 shadow-white  active:shadow-md active:scale-95 cursor-pointer">Completed</button>
        </div>
      </div>
    </div>
  )
}

export default App
