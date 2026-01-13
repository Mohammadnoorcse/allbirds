import Link from "next/link";
import { FaUser, FaBox, FaHeart, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="bg-white rounded-xl shadow-md p-6 h-full">
      <h2 className="font-serif text-xl font-bold mb-6">My Account</h2>

      <nav className="flex flex-col gap-4 text-gray-600">
        <Link href="/dashboard" className="flex items-center gap-3 hover:text-black font-medium">
          <FaUser /> Dashboard
        </Link>
        <Link href="/dashboard/orders" className="flex items-center gap-3 hover:text-black font-medium">
          <FaBox /> Orders
        </Link>
        <Link href="/dashboard/wishlist" className="flex items-center gap-3 hover:text-black font-medium">
          <FaHeart /> Wishlist
        </Link>
        <button className="flex items-center gap-3 text-red-500 hover:text-red-600 font-medium">
          <FaSignOutAlt /> Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
