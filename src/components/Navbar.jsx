import "../styles/components/Navbar.css";
import { IoSearchOutline } from "react-icons/io5";

function Navbar() {
  return (
    <div className="navbar-outer">
      <div className="navbar-content">
        <div>
          <img src="/Sport-News-logo.png" />
        </div>

        <ul className="navbar-links">
          <li>
            <a href="#home-section">Home</a>
          </li>
          <li>
            <a href="#category-section">Category</a>
          </li>
          <li>
            <a href="#trending-section">Trending News</a>
          </li>
          <li>
            <a href="#recent-news-section">Recent News</a>
          </li>
          <li>
            <a href="#club-rank-section">Clubs Ranking</a>
          </li>
          <li>
            <a href="#sports-article-section">Spots Article</a>
          </li>
        </ul>

        <div className="search-btn">
          <button>
            <IoSearchOutline size={20} />
            Seacrh
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
