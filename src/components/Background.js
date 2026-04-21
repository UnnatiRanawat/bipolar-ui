function Background() {
  return (
    <div style={styles.container}>
      <div style={{ ...styles.blob, ...styles.blob1 }}></div>
      <div style={{ ...styles.blob, ...styles.blob2 }}></div>
      <div style={{ ...styles.blob, ...styles.blob3 }}></div>
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    width: "100%",
    height: "100%",
    zIndex: -1,
    top: 0,
    left: 0,
    overflow: "hidden",
  },

  blob: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    filter: "blur(120px)",
    opacity: 0.4, // ADD THIS
    animation: "float 10s infinite ease-in-out",
  },
  blob1: {
    background: "linear-gradient(135deg, #93c5fd, #c4b5fd)",
    top: "10%",
    left: "10%",
  },

  blob2: {
    background: "linear-gradient(135deg, #fbcfe8, #a5f3fc)",
    top: "50%",
    left: "60%",
    animationDelay: "2s",
  },

  blob3: {
    background: "linear-gradient(135deg, #bbf7d0, #ddd6fe)",
    top: "70%",
    left: "20%",
    animationDelay: "4s",
  },
};

export default Background;
