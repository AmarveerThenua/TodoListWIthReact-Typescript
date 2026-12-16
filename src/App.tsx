import Heading from "./components/Heading"
const App = () => {
  return (
    <div className="h-screen w-full bg-gray-800 text-white flex justify-center items-center">
      <div className="min-h-[90%] w-[50%] border border-gray-600 px-10 py-5 rounded-2xl">
        <Heading />
      </div>

    </div>
  )
}

export default App
