import React, { useState } from "react";

const initial = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errors).length === 0) {
      // For assignment: mimic submission
      setSubmitted(true);
      setValues(initial);
      setTimeout(() => setSubmitted(false), 2500);
    }
  };

  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <p>Have a question or feedback? Send us a message.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label>Name</label>
          <input
            className={touched.name && errors.name ? "invalid" : ""}
            name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Prabu S"
          />
          {touched.name && errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="field">
          <label>Email</label>
          <input
            className={touched.email && errors.email ? "invalid" : ""}
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="jhon@example.com"
          />
          {touched.email && errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="field">
          <label>Subject</label>
          <input
            className={touched.subject && errors.subject ? "invalid" : ""}
            name="subject"
            value={values.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Order inquiry"
          />
          {touched.subject && errors.subject && <span className="error">{errors.subject}</span>}
        </div>

        <div className="field">
          <label>Message</label>
          <textarea
            className={touched.message && errors.message ? "invalid" : ""}
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Write your message here…"
          />
          {touched.message && errors.message && <span className="error">{errors.message}</span>}
        </div>

        <button className="btn primary" type="submit">Send Message</button>
        {submitted && <p className="success">Thanks! Your message has been sent.</p>}
      </form>
    </section>
  );
}

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Name is required.";
  if (!v.email.trim()) e.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email.";
  if (!v.subject.trim()) e.subject = "Subject is required.";
  if (!v.message.trim()) e.message = "Message is required.";
  else if (v.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
  return e;
}
