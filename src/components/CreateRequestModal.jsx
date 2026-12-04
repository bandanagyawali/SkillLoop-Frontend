
import { useState } from "react";
import { X, Send } from "lucide-react";

function CreateRequestModal({ isOpen, onClose, onCreate }) {
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    category: "Programming",
    description: "",
    urgency: "Normal",
  });

  const [error, setError] = useState("");

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.subject.trim() ||
      !formData.description.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    onCreate({
      ...formData,
      title: formData.title.trim(),
      subject: formData.subject.trim(),
      description: formData.description.trim(),
    });

    setFormData({
      title: "",
      subject: "",
      category: "Programming",
      description: "",
      urgency: "Normal",
    });

    setError("");
    onClose();
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <section
        className="request-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <span className="modal-eyebrow">ASK THE COMMUNITY</span>
            <h2 id="request-modal-title">Create a help request</h2>
            <p>Tell other students what you need help learning.</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="request-form">
          <label>
            Request title
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Need help understanding React"
              maxLength={90}
            />
          </label>

          <label>
            Subject or skill
            <input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. React, Mathematics, SQL"
              maxLength={50}
            />
          </label>

          <div className="request-form-row">
            <label>
              Category
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Programming</option>
                <option>Computer Science</option>
                <option>Database</option>
                <option>Design</option>
                <option>Mathematics</option>
                <option>Science</option>
                <option>Communication</option>
                <option>Business</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Priority
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
              >
                <option>Normal</option>
                <option>High</option>
              </select>
            </label>
          </div>

          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain what you are struggling with and what kind of help you need..."
              rows={5}
              maxLength={600}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              <Send size={16} />
              Publish request
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default CreateRequestModal;
