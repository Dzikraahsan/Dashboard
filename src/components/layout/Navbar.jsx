import { FaBars } from "react-icons/fa";

const Navbar = ({ toggleSidebar }) => {
  return (
    <div className="h-[3.8em] bg-white/70 dark:bg-[#212320]/70 backdrop-blur-lg flex items-center justify-between px-6 sticky top-0 z-40 transition-colors
      border-b dark:border-[#212320]/50">

      <div className="flex items-center gap-4">

        {/* Hamburger */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden text-gray-600 dark:text-[#eaebed]"
        >
          <FaBars size={20} />
        </button>

        <h1 className="text-[1.1rem] md:text-xl lg:text-xl font-semibold">
          Hi, Dzikra!
        </h1>

      </div>

      <img
        src="https://res.cloudinary.com/da4fjxm1e/image/upload/v1763992288/pp_fyq4iv.png"
        className="rounded-full h-8 w-8"
      />

    </div>
  );
};

export default Navbar;