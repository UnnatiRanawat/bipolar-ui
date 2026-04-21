import { motion } from "framer-motion";

function Hero() {
  return (
    <section style={styles.hero}>
      <motion.div
        className="glass"
        style={styles.box}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="gradient-text">AI Automation for Smarter Businesses</h1>

        <p>
          We build intelligent systems that automate workflows, boost
          productivity, and drive better decisions.
        </p>

        <button style={styles.button} onClick={scrollToContact}>
          Get Started
        </button>
      </motion.div>
    </section>
  );
}

const scrollToContact = () => {
  const section = document.getElementById("contact");
  section.scrollIntoView({ behavior: "smooth" });
};

const styles = {
  hero: {
    minHeight: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  box: {
    padding: "40px",
    maxWidth: "600px",
    textAlign: "center",
  },
  button: {
    marginTop: "20px",
    padding: "12px 24px",
    background: "linear-gradient(90deg, #3b82f6, #9333ea)",
    border: "none",
    color: "white",
    borderRadius: "10px",
  },
};

export default Hero;
