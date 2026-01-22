import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

const Navbar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const email = localStorage.getItem("userEmail");
  const userName = email ? email.split("@")[0] : "User";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleSearch = () => {
    if (!searchText.trim()) return;
    onSearch(searchText);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="navbar">
      <h2 className="logo">Movie App</h2>

      <div className="nav-search-wrapper">
        <input
          type="text"
          placeholder="Search movies"
          className="nav-search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="nav-right">
        <span>Hi, {userName}</span>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
