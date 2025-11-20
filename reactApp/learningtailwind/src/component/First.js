const First = () => {
  return <>
    <h1 className="text-9xl font-bold underline text-blue-600">Hii</h1>
    <p>I am learning Tailwind Css</p>
    <button className=" bg-green-500 hover:bg-green-600 text-white py-2 px-4 p-5 rounded">click me</button>
  <p>Intermediate Level</p>
  <div className="max-w-sm bg-red-400 overflow-hidden shadow-lg rounded p-5 ml-9">
    <img className="w-full rounded" src="https://www.sportico.com/wp-content/uploads/2020/09/0911_IMG.jpg" alt="" />
  <h2 className="text-xl font-semibold mt-1 ">Beautiful Card</h2>
  <p className="text-gray-600 mt-1">This is a simple card layout with tailwind</p>
  <button className="rounded bg-gray-700 text-white py-1 px-2 mt-2 hover:bg-gray-800">Learn More</button>
  </div>

  <p>Flex Box Centerinfg</p>
  <div className="bg-gray-700 text-white flex  justify-center h-screen">
    <h1 className="text-5xl font-bold text-indigo-600">Flex Box </h1>
  </div>

  <p>Responsive Design</p>
  <div className="bg-blue-400 md:bg-green-400 lg:bg-purple-400 text-white p-4">
    Resize the window - color change with screem size!
  </div>

  <p>Grid System</p>
  <div className="bg-gray-400 grid grid-cols-1 sm:grid-cols-2 md:grid:cols:3 gap-4 p-4">
    <div className="bg-red-200 p-6 rounded">1</div>
    <div className="bg-blue-300 p-6 rounded">2</div>
    <div className="bg-yellow-400 p-6 rounded">3</div>
    <div className="bg-purple-500 p-6 rounded">4</div>
    <div className="bg-indigo-600 p-6 rounded">5</div>
    <div className="bg-white p-6 rounded">6</div>
  </div>

  <p>Dark mode</p>
  <div className="dark:bg-gray-900 dark:text-white bg-white text-black p-4">
    <h1>Hello Dark Mode!</h1>
  </div>

  <p>E-commerce Grid</p>
  <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 bg-gray-100">
    <div className="bg-white rounded-lg shadow-md p-4">
      <img src="https://www.kiksarvr.com/assets/img/Blog-assets/blog9-img2.webp" alt="" />
      <h2>Product 1</h2>
      <p>Rs.999</p>
    </div>
  </div>
  </>
}

export default First