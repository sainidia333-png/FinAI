import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

function Header() {
  const today = new Date();

  return (
    <div className="bg-white rounded-3xl shadow-md px-8 py-5 mb-8">

      <div className="flex justify-between items-center">

        {/* Left */}

        <div>

          <p className="text-gray-500">
            {today.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          <h1 className="text-3xl font-bold mt-1">
            Dashboard
          </h1>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          {/* Search */}

          <div className="flex items-center bg-gray-100 px-4 py-2 rounded-xl">

            <FaSearch className="text-gray-500" />

            <input
              placeholder="Search..."
              className="ml-3 bg-transparent outline-none w-48 lg:w-64"
            />

          </div>

          {/* Bell */}

          <button className="relative">

            <FaBell
              size={22}
              className="text-gray-700"
            />

            <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full"></span>

          </button>

          {/* User */}

          <div className="flex items-center gap-3">

            <FaUserCircle
              size={40}
              className="text-blue-600"
            />

            <div>

              <p className="text-sm text-gray-500">
                Welcome
              </p>

              <p className="font-semibold">
                Dia
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Header;