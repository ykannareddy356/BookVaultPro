import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdMenuBook,
  MdBarChart,
  MdFavorite,
  MdSettings,
} from "react-icons/md";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">BookVault</h2>

      <nav>
        <NavLink to="/" end>
          <MdDashboard />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/books">
          <MdMenuBook />
          <span>Books</span>
        </NavLink>

        <NavLink to="/analytics">
          <MdBarChart />
          <span>Analytics</span>
        </NavLink>

        <NavLink to="/favorites">
          <MdFavorite />
          <span>Favorites</span>
        </NavLink>

        <NavLink to="/settings">
          <MdSettings />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;