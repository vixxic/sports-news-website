import "./App.css";
import { useEffect } from "react";

//components
import Navbar from "./components/Navbar";
import PaginationSec from "./components/PaginationSec";

//Sections
import Home from "./sections/Home";
import Category from "./sections/Category";
import TrendingNews from "./sections/TrendingNews";
import RecentNews from "./sections/RecentNews";
import ClubRankings from "./sections/ClubRankings";
import SportsArticle from "./sections/SportsArticle";
import Footer from "./sections/Footer";

//data
import { contents, contentsFooter } from "./data/paginationData";

//lenis
import Lenis from "lenis";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div id="app" className="dm-sans-font">
      <Navbar />
      <Home />
      <Category />
      <TrendingNews />
      <PaginationSec contents={contents} />
      <div id="recentnews-clubrank-con">
        <RecentNews />
        <ClubRankings />
      </div>
      <SportsArticle />
      <Footer />
    </div>
  );
}

export default App;
