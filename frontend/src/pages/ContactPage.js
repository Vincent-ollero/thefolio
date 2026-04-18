import { useState } from "react";
import Nav from "../components/Nav";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (!formData.email) {
      setError("Email is required!");
      return;
    }

    setError("");
    setSubmitted(true);
    console.log(formData);
  };

  return (
    <div>

      <main>
        <h1>Contact Us</h1>

        {submitted ? (
          <p className="success-message">
            Thank you! We will get back to you soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            {error && <p style={{ color: "red" }}>{error}</p>}

            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit">Send</button>
          </form>
        )}
      </main>
    </div>
  );
};

export default ContactPage;