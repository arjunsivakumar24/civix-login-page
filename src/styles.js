// styles.js

export const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "24px",
    
    },

  card: {
    width: "1100px",
    height: "82vh",
    background: "#fff",
    borderRadius: "18px",
    display: "flex",
    overflow: "hidden",
    
    boxShadow: "0 25px 40px rgba(0,0,0,0.12)",
  },

  left: {
    width: "50%",
    padding: "36px",
    background: "linear-gradient(180deg,#f6fbff,#e6f3ff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  leftInner: {
    width: "100%",
    maxWidth: "380px",
  },

  brand: {
    fontSize: "22px",
    fontWeight:"900",
    
    textAlign: "center",
    
  },

  title: {
    marginTop: "10px",
    fontSize: "16px",
    fontWeight: "700",
    textAlign: "center",
  },

  subtitle: {
    marginTop: "8px",
    fontSize: "12px",
    fontStyle: "italic",
    textAlign: "center",
    color: "#64748b",
    lineHeight: "1.6",
  },

  formCard: {
    marginTop: "22px",
    padding: "22px",
    borderRadius: "14px",
    border: "0.5px solid aqua",
    background: "linear-gradient(180deg,#f0f9ff,#e0f2fe)",
    boxShadow: "0 14px 30px rgba(0,0,0,0.1)",
  },

  label: {
    fontSize: "14px",
    fontWeight: "800",
    marginBottom: "6px",
    display: "block",
  },

  input: (error) => ({
    width: "92%",
    padding: "10px",
    fontSize: "14px",
    fontWeight: "600",
    borderRadius: "8px",
    border: error ? "1px solid #ef4444" : "1px solid #00ffff",
    outline: "none",
    marginBottom: "6px",
  }),

  error: {
    fontSize: "12px",
    color: "#ef4444",
    marginBottom: "10px",
    fontStyle: "italic",
  },

  rememberRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    margin: "10px 0",
    fontWeight: "600",
  },

  checkbox: {
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    accentColor: "#1d8ff3",
    cursor: "pointer",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#1d8ff3",
    color: "#fff",
    fontWeight: "1000",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginTop: "8px",
    fontSize:"20px",
  },

  link: {
    display: "block",
    width: "100%",
    textAlign: "center",
    fontSize: "14px",
    color: "#1d8ff3",
    fontWeight: "500",
    background: "none",
    border: "none",
    cursor: "pointer",
    marginTop: "10px",
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "14px",
  },

  footerLink: {
    fontSize: "14px",
    color: "#1d8ff3",
    fontWeight: "700",
    textDecoration: "underline",
    background: "none",
    border: "none",
    cursor: "pointer",
  },

  right: {
    width: "50%",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
};
