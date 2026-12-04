
import { useState } from "react";
import {
  Plus,
  Trash2,
  CalendarDays,
  HandHelping,
} from "lucide-react";

import { useAppData } from "../context/AppDataContext";
import CreateRequestModal from "../components/CreateRequestModal";

function MyRequestsPage() {
  const {
    myRequests,
    createHelpRequest,
    deleteHelpRequest,
  } = useAppData();

  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleDelete(requestId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this help request?"
    );

    if (confirmed) {
      deleteHelpRequest(requestId);
    }
  }

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="section-eyebrow">YOUR ACTIVITY</p>
          <h1>My Requests</h1>
          <p>Manage the help requests you have shared with the community.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={18} />
          Add Request
        </button>
      </section>

      <section className="my-requests-summary">
        <div className="summary-icon">
          <HandHelping size={23} />
        </div>
        <div>
          <strong>{myRequests.length} requests created</strong>
          <p>Your requests appear in the community Help Feed.</p>
        </div>
      </section>

      <section className="my-requests-list">
        {myRequests.length > 0 ? (
          myRequests.map((request) => (
            <article className="my-request-card" key={request.id}>
              <div className="my-request-main">
                <div className="my-request-title-row">
                  <h3>{request.title}</h3>
                  <span className="request-status">{request.status}</span>
                </div>

                <div className="my-request-meta">
                  <span>{request.subject}</span>
                  <span>{request.category}</span>
                  <span>
                    <CalendarDays size={14} />
                    {new Date(request.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p>{request.description}</p>
              </div>

              <div className="my-request-actions">
                <span className={`urgency-label ${request.urgency === "High" ? "high" : ""}`}>
                  {request.urgency} priority
                </span>

                <button
                  className="delete-request-button"
                  onClick={() => handleDelete(request.id)}
                  aria-label={`Delete ${request.title}`}
                >
                  <Trash2 size={17} />
                  Delete
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state requests-empty">
            <HandHelping size={34} />
            <h3>You haven't created any requests yet</h3>
            <p>
              When you need help learning something, create a request
              and let other students help you.
            </p>
            <button
              className="primary-button"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size={18} />
              Create your first request
            </button>
          </div>
        )}
      </section>

      <CreateRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={createHelpRequest}
      />
    </>
  );
}

export default MyRequestsPage;
