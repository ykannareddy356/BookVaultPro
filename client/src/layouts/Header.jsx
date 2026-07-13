import { MdNotifications, MdDarkMode } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <h2>BookVault Pro</h2>

      <div className="header-right">
        <MdNotifications size={24} />
        <MdDarkMode size={24} />
        <FaUserCircle size={30} />
      </div>
    </header>
  );
}

export default Header;