import React, { useState, useEffect } from "react";
import { styles } from "./styles";

const App = () => {
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
  document.body.style.margin = "0";
  document.body.style.padding = "0";
  document.body.style.overflow = "hidden";
  document.body.style.fontFamily =
  '"Poppins", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';


  /*  BLUE BODY BACKGROUND */
  document.body.style.background =
    "linear-gradient(245deg,rgba(204, 239, 255, 0.61),rgba(153, 221, 255, 0.57),rgba(102, 204, 255, 0.69))";

}, []);


  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!emailOrUsername.trim()) {
      newErrors.emailOrUsername = "Email or Username required";
    }
    if (!password.trim()) {
      newErrors.password = "Password required";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    console.log({ emailOrUsername, password, remember });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* LEFT */}
        <div style={styles.left}>
          <div style={styles.leftInner}>
            <div style={styles.brand}>CLEAN STREET</div>
            <div style={styles.title}>Login to your civix Account</div>
            <div style={styles.subtitle}>
              Help us to build a cleaner community by
              <br />
              reporting issues.
            </div>

            <div style={styles.formCard}>
              <form onSubmit={handleSubmit}>
                <label style={styles.label}>Email or username</label>
                <input
                  style={styles.input(errors.emailOrUsername)}
                  value={emailOrUsername}
                  onChange={(e) => setEmailOrUsername(e.target.value)}
                  placeholder="Enter Email or Username"
                />
                {errors.emailOrUsername && (
                  <div style={styles.error}>{errors.emailOrUsername}</div>
                )}

                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  style={styles.input(errors.password)}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your Password"
                />
                {errors.password && (
                  <div style={styles.error}>{errors.password}</div>
                )}

                <div style={styles.rememberRow}>
                  <input
                    type="checkbox"
                    style={styles.checkbox}
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember Me
                </div>

                <button style={styles.button}>Login</button>

                <button type="button" style={styles.link}>
                  Forgot Password ?
                </button>

     <button
  type="button"
  style={{
    ...styles.link,
    color: "#000000",      // black
    fontStyle: "italic",   // italic for “Don’t have an account?”
  }}
>
  Don’t have an account?{" "}
  <span
    style={{
      color: "#1d8ff3",   // blue
      fontWeight: 700,
      fontStyle: "normal", // keep Sign Up NOT italic
    }}
  >
    Sign Up
  </span>
</button>



                <div style={styles.footer}>
                  <button style={styles.footerLink}>Terms of Service</button>
                  <button style={styles.footerLink}>Privacy policy</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          <img
            src="/clean-street.jpg"
            alt="Clean Street"
            style={styles.image}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
