import React, { useState } from "react";

const styles = {
  navbar: {
    backgroundColor: "#1e3d5c",
    padding: "0 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "56px",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "700",
    whiteSpace: "nowrap",
    cursor: "pointer",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
    listStyle: "none",
    margin: "0",
    padding: "0",
  },
  navLink: {
    color: "#cdd9e5",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    paddingBottom: "2px",
  },
  navLinkActive: {
    color: "#ffffff",
    textDecoration: "underline",
    textUnderlineOffset: "4px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  searchContainer: {
    position: "relative",
  },
  searchInput: {
    backgroundColor: "#ffffff",
    border: "none",
    borderRadius: "20px",
    padding: "7px 16px 7px 36px",
    fontSize: "14px",
    width: "220px",
    outline: "none",
    color: "#333",
  },
  searchIcon: {
    position: "absolute",
    left: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#999",
    fontSize: "14px",
    pointerEvents: "none",
  },
  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#2e6da4",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
    border: "2px solid #4a90c4",
  },
};

const navItems = ["Home", "Datasets", "Build Report", "My Reports", "Shared", "Admin"];

const searchPlaceholders = {
  "Datasets": "Search...",
  "My Reports": "Search my reports",
  "Shared": "Search shared reports",
  "default": "Search...",
};

export default function Navbar({ activePage, onNavChange }) {
  const [searchValue, setSearchValue] = useState("");

  const handleClick = (item) => {
    if (onNavChange) onNavChange(item);
  };

  const placeholder = searchPlaceholders[activePage] || searchPlaceholders["default"];

  return (
    <nav style={styles.navbar}>
      <span style={styles.logo} onClick={() => handleClick("Datasets")}>
        Appasamy Data Explorer
      </span>

      <ul style={styles.navLinks}>
        {navItems.map((item) => (
          <li key={item}>
            <span
              style={activePage === item ? styles.navLinkActive : styles.navLink}
              onClick={() => handleClick(item)}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>

      <div style={styles.rightSection}>
        <div style={styles.searchContainer}>
          <span style={styles.searchIcon}>&#128269;</span>
          <input
            style={styles.searchInput}
            placeholder={placeholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        <div style={styles.avatar}>DA</div>
      </div>
    </nav>
  );
}
