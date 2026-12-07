import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Get In Touch</h1>
        <p>Have a question or want to work together? Feel free to contact me!</p>
      </div>

      <div className="contact-content">
        {/* Contact Information */}
        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>
            I'm always open to discussing new projects, creative ideas,
            and opportunities.
          </p>

          <div className="info-item">
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>yourmail@example.com</p>
            </div>
          </div>

          <div className="info-item">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>Indore, Madhya Pradesh</p>
            </div>
          </div>

          <div className="info-item">
            <span>💼</span>
            <div>
              <h3>LinkedIn</h3>
              <p>Connect with me professionally</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Me a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Write your message..." rows="5" required />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;