import { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setMessage("");
  };

  return (
    <div className="card">
      <h1>Contact / Help</h1>
      <p>Email: help@college.edu</p>
      <p>Phone: +91 80000 00000</p>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Describe your problem..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit">Send</button>
      </form>
      {sent && <p className="success">Your message has been sent. We'll reply soon.</p>}
    </div>
  );
}