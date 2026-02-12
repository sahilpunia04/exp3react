import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PersonHierarchy from "./PersonHierarchy.jsx";
import ProductCards from "./ProductCards.jsx";
import LibraryManager from "./LibraryManager.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <h1 style={styles.logo}>My App</h1>
          <ul style={styles.navList}>
            <li>
              <Link to="/" style={styles.navLink}>Person Hierarchy</Link>
            </li>
            <li>
              <Link to="/products" style={styles.navLink}>Product Cards</Link>
            </li>
            <li>
              <Link to="/library" style={styles.navLink}>Library Manager</Link>
            </li>
          </ul>
        </div>
      </nav>
      
      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<PersonHierarchy />} />
          <Route path="/products" element={<ProductCards />} />
          <Route path="/library" element={<LibraryManager />} />
        </Routes>
      </main>
    </Router>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#333",
    padding: "0",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  logo: {
    color: "white",
    margin: "0",
    fontSize: "24px",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    margin: "0",
    padding: "0",
    gap: "30px",
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    padding: "10px 15px",
    borderRadius: "4px",
    transition: "background-color 0.3s",
  },
  main: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
  },
};

export default App;
