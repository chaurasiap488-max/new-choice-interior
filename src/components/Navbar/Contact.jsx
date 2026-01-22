import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">
          <h3>New Choice Interior</h3>
          <p>📍 Manufactoring address -Plot no 5 gali no.11 transformer wala gali, Agar colony, Opposite of B-210A Noida ph2, Uttar pradesh</p>
          <p>📞 +91 9811835066</p>
          <p>📧 ncimitesh@gmail.com</p>

          <p className="gst">
            <strong>GST No:</strong> 09AFTPC9884J1ZH
            <p className="gst">
                </p>
            <strong>PAN No:</strong> AFTPC9884J
            <p className="pan">
            </p>
          </p>

          <a
            href="https://wa.me/9811835066"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-link"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* RIGHT MAP */}
        <div className="contact-map">
          <iframe
            title="Google Map"
             src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3504.7679666094873!2d77.40614387549765!3d28.546693275711647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDMyJzQ4LjEiTiA3N8KwMjQnMzEuNCJF!5e0!3m2!1sen!2sin!4v1767620637240!5m2!1sen!2sin" 
             allowFullScreen=""
            loading="lazy"
          ></iframe>
            
        </div>

      </div>
    </section>
  );
};

export default Contact;
