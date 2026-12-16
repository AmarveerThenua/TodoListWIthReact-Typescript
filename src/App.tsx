import { IoDocumentTextOutline } from "react-icons/io5";
import { useState } from "react"

interface Buttons {
  name: string;
}

const App = () => {
  const [active, setActive] = useState<string>("All")
  const buttons: Buttons[] = [
    {
      name: "All",
    },
    {
      name: "Active",
    },
    {
      name: "Completed",
    }
  ]

  return (
    <div className="h-screen w-full bg-gray-800 text-white flex justify-center items-center">
      <div className="min-h-[90%] w-[50%] border border-gray-600 px-10 py-5 rounded-2xl">
        <div>
          <h1 className="uppercase text-center font-bold font-poppins p-2">Todo React + Typescript</h1>
        </div>
        <div className="flex justify-between my-4 border-b border-gray-500 pb-3">
          {buttons.map((btn) => (
            <button key={btn.name} onClick={() => {
              setActive(btn.name)
            }} className={`bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2   active:scale-95 cursor-pointer ${btn.name === active ? "shadow-white shadow-md" : "text-gray-400"
              }
              `}>{btn.name}</button>
          ))}


        </div>
        <div className="my-5">
          <form className="flex justify-between">
            <div className=" relative w-[80%] px-10 border border-gray-500 rounded-xl">
              <input
              className="w-full h-full outline-none"
                type="text"
                placeholder="Write your todo"
              />
              <div className="absolute top-1/2 left-3 -translate-y-1/2 h-full font-bold flex items-center">

                <IoDocumentTextOutline className="text-xl" />
              </div>
            </div>
            <button
              className="bg-blue-700 px-10 py-1 rounded-xl font-poppins pt-2 active:scale-95 cursor-pointer shadow-white active:shadow-md ">Add</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
