
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

import {
  HandHelping,
  Users,
  MessageCircle,
  GitCompareArrows,
  Plus,
  ArrowRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import { useAppData } from "../context/AppDataContext";
import { useAuth } from "../context/AuthContext";
import CreateRequestModal from "../components/CreateRequestModal";

function getInitials(name = "") {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getMatchDetails(currentUser, student) {
  const myTeaching = currentUser?.teachingSkills || [];
  const myLearning = currentUser?.learningInterests || [];

  const studentTeaching = student.teachingSkills || [];
  const studentLearning = student.learningInterests || [];

  const canTeachMe = myLearning.filter((skill) =>
    studentTeaching.some(
      (item) => item.toLowerCase() === skill.toLowerCase()
    )
  );

  const canLearnFromMe = myTeaching.filter((skill) =>
    studentLearning.some(
      (item) => item.toLowerCase() === skill.toLowerCase()
    )
  );

  return {
    canTeachMe,
    canLearnFromMe,
    score: canTeachMe.length + canLearnFromMe.length,
  };
}

function DashboardPage() {
  const {
    currentUser,
    users,
    otherUsers,
    myRequests,
    conversations,
    helpRequests,
    createHelpRequest,
  } = useAppData();

  const { logout } = useAuth();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const suggestions = otherUsers
    .map((student) => ({
      ...student,
      ...getMatchDetails(currentUser, student),
    }))
    .filter((student) => student.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const latestRequests = helpRequests
    .filter((request) => request.status === "Open")
    .slice(0, 3);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <section className="dashboard-welcome">
        <div>
          <p className="welcome-date">{currentDate}</p>

          <h1>
            Good to see you,{" "}
            {currentUser?.fullName?.split(" ")[0] || "Student"}!
            <span> ✦</span>
          </h1>

          <p>
            Ready to learn something new or share what you know today?
          </p>
        </div>

        <button
          className="create-request-button"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={19} />
          Create a Help Request
        </button>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-top">
            <span>My Help Requests</span>
            <div className="stat-icon sage-icon">
              <HandHelping size={21} />
            </div>
          </div>
          <h2>{String(myRequests.length).padStart(2, "0")}</h2>
          <p>Requests you've created</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Potential Partners</span>
            <div className="stat-icon olive-icon">
              <Users size={21} />
            </div>
          </div>
          <h2>{String(suggestions.length).padStart(2, "0")}</h2>
          <p>Students with matching skills</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Conversations</span>
            <div className="stat-icon peach-icon">
              <MessageCircle size={21} />
            </div>
          </div>
          <h2>{String(conversations.length).padStart(2, "0")}</h2>
          <p>Available conversations</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Community Requests</span>
            <div className="stat-icon purple-icon">
              <GitCompareArrows size={21} />
            </div>
          </div>
          <h2>
            {String(
              helpRequests.filter((request) => request.status === "Open").length
            ).padStart(2, "0")}
          </h2>
          <p>Open help requests</p>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">YOUR LEARNING NETWORK</p>
            <h2>Suggested partners</h2>
            <p>Students who can teach you or learn from you.</p>
          </div>

          <span className="section-count">
            {suggestions.length} suggestions
          </span>
        </div>

        <div className="partner-grid">
          {suggestions.length > 0 ? (
            suggestions.map((student) => (
              <article className="partner-card" key={student.id}>
                <div className="partner-card-top">
                  <div className="partner-avatar">
                    {getInitials(student.fullName)}
                  </div>

                  <span className="match-label">
                    {student.score} skill match
                  </span>
                </div>

                <h3>{student.fullName}</h3>

                <p className="partner-semester">
                  {student.semester}
                </p>

                <div className="partner-subject">
                  <GraduationCap size={16} />
                  <strong>{student.department}</strong>
                </div>

                <div className="partner-description">
                  {student.canTeachMe.length > 0 && (
                    <p>
                      <strong>Can teach you:</strong>{" "}
                      {student.canTeachMe.join(", ")}
                    </p>
                  )}

                  {student.canLearnFromMe.length > 0 && (
                    <p>
                      <strong>Can learn from you:</strong>{" "}
                      {student.canLearnFromMe.join(", ")}
                    </p>
                  )}
                </div>

                <Link to="/messages" className="partner-connect">
                  View conversations <ArrowRight size={16} />
                </Link>
              </article>
            ))
          ) : (
            <p className="empty-state">
              No matching partners found yet. Try updating your skills.
            </p>
          )}
        </div>
      </section>

      <section className="dashboard-lower-grid">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h2>Latest help requests</h2>
              <p>See where you can help other students.</p>
            </div>

            <Link to="/help-feed" aria-label="View all requests">
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="dashboard-request-list">
            {latestRequests.length > 0 ? (
              latestRequests.map((request) => {
                const owner = users.find(
                  (student) => student.id === request.userId
                );

                return (
                  <div
                    className="dashboard-request-item"
                    key={request.id}
                  >
                    <div className="request-small-icon">
                      <HandHelping size={18} />
                    </div>

                    <div>
                      <strong>{request.title}</strong>
                      <p>
                        {owner?.fullName || "Unknown student"} ·{" "}
                        {request.subject}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="empty-state">
                No open help requests at the moment.
              </p>
            )}
          </div>

          <Link to="/help-feed" className="panel-footer-link">
            Explore Help Feed <ArrowRight size={16} />
          </Link>
        </div>

        <div className="dashboard-panel quick-panel">
          <div className="panel-heading">
            <div>
              <h2>Keep learning</h2>
              <p>Your learning tools in one place.</p>
            </div>

            <Sparkles size={21} />
          </div>

          <Link to="/help-feed" className="quick-action">
            <HandHelping size={20} />
            <span>
              <strong>Explore Help Feed</strong>
              <small>Ask questions or help someone</small>
            </span>
            <ArrowRight size={17} />
          </Link>

          <Link to="/messages" className="quick-action">
            <MessageCircle size={20} />
            <span>
              <strong>Private Messages</strong>
              <small>Continue your conversations</small>
            </span>
            <ArrowRight size={17} />
          </Link>

          <Link to="/profile" className="quick-action">
            <Users size={20} />
            <span>
              <strong>Update your profile</strong>
              <small>Keep your skills up to date</small>
            </span>
            <ArrowRight size={17} />
          </Link>

          <button
            className="quick-action"
            onClick={handleLogout}
            type="button"
          >
            <Users size={20} />
            <span>
              <strong>Logout</strong>
              <small>Sign out of your account</small>
            </span>
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>© 2026 SkillLoop</span>
        <span>Learn together. Grow together.</span>
      </footer>

      <CreateRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={createHelpRequest}
      />
    </>
  );
}

export default DashboardPage;
