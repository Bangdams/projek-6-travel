export function Navbar() {
  return (
    <div className="h-15 px-5 flex items-center justify-between">
      <p>Travel See</p>
      <div className="grid grid-cols-4 gap-2">
        <a href="#" className="font-semibold">
          Home
        </a>
        <a href="#" className="text-gray-500">
          About
        </a>
        <a href="#" className="text-gray-500">
          Packages
        </a>
        <a href="#" className="text-gray-500">
          Community
        </a>
      </div>

      <button className="bg-blue-500 text-white  py-2 px-5 rounded-md cursor-pointer">
        Sign Up
      </button>
    </div>
  );
}
