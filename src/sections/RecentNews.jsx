import "../styles/sections/RecentNews.css";

import { recentNewsData } from "../data/recentAndRankData";
import { IoIosArrowRoundForward } from "react-icons/io";

function RecentNews() {
  return (
    <div id="recent-news-section">
      <h2>Recent News</h2>

      <div className="recent-news-content">
        <div className="recent-news-highligth">
          {recentNewsData.map((news, index) =>
            news.highlight ? (
              <div className="highlight-news" key={index}>
                <img src={news.img} />
                <div className="highlight-news-text-con">
                  <p>Day 5 Highlights</p>
                  <h4>{news.title}</h4>
                </div>
              </div>
            ) : (
              ""
            ),
          )}
        </div>
        <div className="recent-news-list">
          {recentNewsData.map((news, index) =>
            !news.highlight ? (
              <div className="list" key={index}>
                <div>
                  <img src={news.img} />
                </div>
                <div className="list-text-con">
                  <p>
                    <span>{news.category}</span>
                    <span>{news.date}</span>
                  </p>
                  <h4>{news.title}</h4>
                </div>
              </div>
            ) : (
              ""
            ),
          )}
          <div className="recent-news-btn-con">
            <button>More {<IoIosArrowRoundForward size={25} />}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecentNews;
