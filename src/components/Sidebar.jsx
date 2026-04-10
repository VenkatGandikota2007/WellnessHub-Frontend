import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBrain,
  FaDumbbell,
  FaAppleAlt,
  FaHeartbeat,
  FaUserMd,
  FaPhone
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard"><FaHome /> Dashboard</NavLink>
      <NavLink to="/mental-health"><FaBrain /> Mental Health</NavLink>
      <NavLink to="/fitness"><FaDumbbell /> Fitness</NavLink>
      <NavLink to="/nutrition"><FaAppleAlt /> Nutrition</NavLink>
      <NavLink to="/tracker"><FaHeartbeat /> Tracker</NavLink>
      <NavLink to="/counseling"><FaUserMd /> Counseling</NavLink>
      <NavLink to="/hotline"><FaPhone /> Hotline</NavLink>
    </aside>
  );
}

export default Sidebar;