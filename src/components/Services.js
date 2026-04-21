import { motion } from "framer-motion";

function Services() {
  const services = [
    "AI Automation",
    "Data Analytics",
    "Custom AI Solutions",
  ];

  return (
    <section id="services">
      <h2 style={{ textAlign: "center" }}>Our Services</h2>

      <div style={styles.container}>
        {services.map((s, i) => (
          <motion.div
            key={i}
            className="glass"
            style={styles.card}
            whileHover={{ scale: 1.05 }}
          >
            <h3>{s}</h3>
            <p>Smart solutions for modern businesses.</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    padding: "25px",
    textAlign: "center",
  },
};

export default Services;