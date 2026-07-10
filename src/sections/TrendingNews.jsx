import "../styles/sections/TrendingNews.css";
import { useEffect } from "react";
import WhiteBorderDiv from "../components/WhiteBorderDiv";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function TrendingNews() {
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#trending-section",
        start: "50% bottom",
      },
    });

    tl.from(".img-text-con div, .sub-main-title-con", { opacity: 0, x: "100" });
  }, []);
  return (
    <div id="trending-section">
      <div className="trending-text-content">
        <h2>Trending News</h2>

        <div className="news-con">
          <div className="news-box">
            <img src="/TrendingNews/race-hose.png" />
            <div className="news-des-con">
              <p className="date">Race98 - 03 June 2023</p>
              <p className="title">
                6-Year-Old Horse Dies at Belmont Park After Race Injury
              </p>
              <p className="des">
                NEW YORK—A 6-year-old horse died after being injured in a race
                at Belmont Park ahead of next week’s
              </p>
            </div>
          </div>

          <hr />

          <div className="news-box">
            <img src="/TrendingNews/bicycle-racing.png" />
            <div className="news-des-con">
              <p className="date">Jony.Ls - 03 June 2023</p>
              <p className="title">
                Savilia Blunk Embraces Longer Season with World Cup
              </p>
              <p className="des">
                Last year, Savilia Blunk took a more conservative approach to
                her first season as an Elite Class athlete, skipping some
              </p>
            </div>
          </div>

          <hr />

          <div className="news-box">
            <img src="/TrendingNews/boxing-arena.png" />
            <div className="news-des-con">
              <p className="date">King.F - 03 June 2023</p>
              <p className="title">
                Ryan Garcia is fighting again, this time on social media
              </p>
              <p className="des">
                Boxing star Ryan Garcia and his promoter, Hall of Fame fighter
                Oscar De La Hoya, reignited their war of words via Twitter on
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="trending-news-img-con">
        <img src="/TrendingNews/sportsman-drinking-water.png" />

        <div className="img-text-con">
          <WhiteBorderDiv text="Cycling" />
          <div className="sub-main-title-con">
            <p>Debits - 03 June 2023</p>
            <h1>DISCOVER THE MEMBER BENEFITS OF USA CYCLING!</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrendingNews;
