
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

import {
  LayoutDashboard,
  HandHelping,
  MessageCircle,
  GraduationCap,
  Menu,
  X,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import ProfileMenu from "./ProfileMenu";

import "../styles/dashboard.css";
import "../styles/student-pages.css";

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Help Feed",
    path: "/help-feed",
    icon: HandHelping,
  },
  {
    label: "Messages",
    path: "/messages",
    icon: MessageCircle,
  },
];

function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      {sidebarOpen && (
        <div
          className="dashboard-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`dashboard-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="dashboard-logo">
          <div className="dashboard-logo-icon">
            <GraduationCap size={25} />
          </div>

          <span>SkillLoop</span>

          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-heading">MAIN MENU</p>

          <nav className="sidebar-navigation">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-card-icon">
              <Sparkles size={20} />
            </div>

            <h4>Learning is better together!</h4>
            <p>Share what you know and learn something new.</p>

            <Link to="/help-feed">
              Explore requests <ArrowRight size={15} />
            </Link>
          </div>

          <p className="sidebar-heading">YOUR ACCOUNT</p>

          <div className="sidebar-user">
            <div className="user-avatar">
              {user?.fullName
                ?.split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="sidebar-user-info">
              <strong>{user?.fullName}</strong>
              <span>{user?.department}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={23} />
          </button>

          <div className="student-topbar-brand">
            SkillLoop
          </div>

          <div className="topbar-actions">
            <ProfileMenu user={user} />
          </div>
        </header>

        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default StudentLayout;
