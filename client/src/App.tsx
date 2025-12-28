import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Crud from './pages/Crud';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <div className="logo">Pollution Index</div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
          <NavLink to="/crud" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/crud" element={<Crud />} />
      </Routes>
     <footer
      style={{
        background: "linear-gradient(135deg, #27AE60, #2ECC71)",
        color: "#FFFFFF",
        padding: "35px 0",
        marginTop: "60px",
        fontFamily: "Inter, Arial, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          padding: "0 20px"
        }}
      >

        {/* LEFT SECTION */}
        <div
          style={{
            lineHeight: "1.8",
            fontSize: "14px",
            marginBottom: "15px"
          }}
        >
          <div style={{ fontSize: "18px", fontWeight: "700" }}>
            🌍 Pollution Index
          </div>
          Monitoring Air, Water & Environmental Quality <br />
          © {new Date().getFullYear()} All Rights Reserved
        </div>

        {/* CENTER SECTION */}
        <div
          style={{
            maxWidth: "420px",
            textAlign: "center",
            fontSize: "13px",
            color: "#ECF0F1",
            marginBottom: "15px"
          }}
        >
          This platform displays pollution-related data for awareness and
          educational purposes only. Actual pollution levels may vary
          depending on location, time, and environmental conditions.
        </div>

        {/* RIGHT SECTION – BUTTONS */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap"
          }}
        >

          {/* GitHub Button */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "10px 18px",
              backgroundColor: "#FFFFFF",
              color: "#27AE60",
              borderRadius: "25px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
            }}
          >
            GitHub
          </a>

          {/* Privacy Button */}
          <a
            href="/privacy"
            style={{
              padding: "10px 18px",
              backgroundColor: "rgba(255,255,255,0.25)",
              color: "#FFFFFF",
              borderRadius: "25px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "13px",
              border: "1px solid rgba(255,255,255,0.5)"
            }}
          >
            Privacy Policy
          </a>

          {/* About Button */}
          <a
            href="/about"
            style={{
              padding: "10px 18px",
              backgroundColor: "#1ABC9C",
              color: "#FFFFFF",
              borderRadius: "25px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
            }}
          >
            About
          </a>

        </div>
      </div>
    </footer>

    </BrowserRouter>
  );
}

export default App;
