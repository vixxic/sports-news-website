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

//gsap
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    //gsap animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#recentnews-clubrank-con",
        markers: true,
        start: "20% bottom",
      },
    });

    tl.from("#recent-news-section", { opacity: 0, x: -100 });
    tl.from("#club-rank-section", { opacity: 0, x: 100 }, "<");

    //lenis
    const lenis = new Lenis({
      duration: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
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
