function Features() {
  const features = [
    "⚡ Automation",
    "📊 Data Insights",
    "🤖 AI Workflows",
    "🚀 Fast Execution",
  ];

  return (
    <section id="features">
      <h2 style={{ textAlign: "center" }}>Why Choose Us</h2>

      <div style={styles.grid}>
        {features.map((f, i) => (
          <div key={i} className="glass" style={styles.box}>
            {f}
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  box: {
    padding: "20px",
    textAlign: "center",
  },
};

export default Features;