import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [message, setMessage] = useState("");

  return (
    <section className="contact-section">

      <div className="left-content">
        <h2>Ready to</h2>
        <h1>Future-Proof Your IT?</h1>
      </div>

      <div className="right-content">

        <form>

          <div className="row">
            <div className="input-group">
              <input type="text" placeholder="Full name*" />
            </div>

            <div className="input-group">
              <input type="text" placeholder="Phone No*" />
            </div>
          </div>

          <div className="row">
            <div className="input-group">
              <input type="email" placeholder="Email*" />
            </div>

            <div className="input-group">
              <input type="text" placeholder="Organization Name*" />
            </div>
          </div>

          <div className="input-group">
            <textarea
              rows="6"
              maxLength={500}
              placeholder="Type Your Message (Max.500 Characters)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>

          <div className="bottom-row">
            <span className="char-count">
              {message.length}/500 Characters
            </span>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </div>

        </form>

      </div>

    </section>
  );
}