function Navbar() {
  return (
    <nav className="glass" style={styles.nav}>
      <h2 className="gradient-text">Bipolar</h2>
      <div style={styles.links}>
        <a href="#services" style={{ color: "#0f172a" }}>Services</a>
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    margin: "10px",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
};

export default Navbar;