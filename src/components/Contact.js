import { useState } from "react";

function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!email) {
      setMessage("Please enter your email");
      return;
    }

    // Simulate submission
    setMessage("✅ Submitted successfully!");
    setEmail("");
  };

  return (
    <section id="contact" style={styles.section}>
      <div className="glass" style={styles.box}>
        <h2>Let’s Build Together</h2>

        <input
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button} onClick={handleSubmit}>
          Submit
        </button>

        {message && <p>{message}</p>}
      </div>
    </section>
  );
}

const styles = {
  section: {
    display: "flex",
    justifyContent: "center",
    padding: "80px 20px",
  },
  box: {
    padding: "30px",
    textAlign: "center",
  },
  input: {
    padding: "12px",
    margin: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px 20px",
    background: "#3b82f6",
    border: "none",
    color: "white",
    borderRadius: "8px",
  },
};

export default Contact;