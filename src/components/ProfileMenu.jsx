
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Settings,
  HandHelping,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function ProfileMenu({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.fullName
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="profile-menu-wrapper">
      <button
        className="profile-menu-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
      >
        <div className="user-avatar">{initials}</div>

        <div className="profile-trigger-info">
          <strong>{user?.fullName}</strong>
          <span>Student</span>
        </div>

        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <>
          <div
            className="profile-menu-backdrop"
            onClick={() => setIsOpen(false)}
          />

          <div className="profile-menu-dropdown">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
            >
              <UserRound size={17} />
              My Profile
            </Link>

            <Link
              to="/profile/edit"
              onClick={() => setIsOpen(false)}
            >
              <Settings size={17} />
              Edit Profile
            </Link>

            <Link
              to="/my-requests"
              onClick={() => setIsOpen(false)}
            >
              <HandHelping size={17} />
              My Requests
            </Link>

            <button onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ProfileMenu;
