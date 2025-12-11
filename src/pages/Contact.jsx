import React from 'react';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>Get in touch with us for appointments and inquiries.</p>
      
      <div className="contact-info">
        <h2>Sri Beauty Parlor</h2>
        <div className="info-item">
          <span className="label">Name:</span>
          <span className="value">Sri</span>
        </div>
        <div className="info-item">
          <span className="label">Email:</span>
          <a href="mailto:sri@sri.com">sri@sri.com</a>
        </div>
      </div>

      <div className="contact-form">
        <h2>Send us a Message</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
