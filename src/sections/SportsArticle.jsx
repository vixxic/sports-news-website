import "../styles/sections/SportsArticle.css";
import { useState } from "react";

//components
import WhiteBorderDiv from "../components/WhiteBorderDiv";
import BlackBtn from "../components/BlackBtn";

//swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { PiSignatureFill } from "react-icons/pi";

//data
import { sportsArticleData } from "../data/sportsArticleData";

//icons
import { IoIosArrowRoundForward, IoIosArrowRoundBack } from "react-icons/io";

function SportsArticle() {
  const [swiper, setSwiper] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    <div id="sports-article-section">
      <h2>Sports Article</h2>

      <Swiper
        onSwiper={setSwiper}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        modules={[Navigation, Pagination]}
        slidesPerView={3}
        spaceBetween={30}
        navigation={{
          prevEl: ".prev-btn",
          nextEl: ".next-btn",
        }}
      >
        {sportsArticleData.map((article) => (
          <SwiperSlide className="article-slide" key={article.postId}>
            <div className="article-cover-con">
              <img src={article.img} />
              <WhiteBorderDiv text={article.category} />
            </div>
            <div className="uploader-con">
              <img src={article.userProfile} />
              <p>{article.user}</p>
            </div>
            <div className="article-content-con">
              <p>{article.date}</p>
              <h3>{article.title}</h3>
              <p>{article.des}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="sports-article-navigate-con">
        <div className="prev-btn" style={{ opacity: isBeginning ? "0.5" : 1 }}>
          <BlackBtn
            content={<IoIosArrowRoundBack size={45} />}
            radius={false}
            padding={false}
          />
        </div>
        <div className="next-btn" style={{ opacity: isEnd ? "0.5" : 1 }}>
          <BlackBtn
            content={<IoIosArrowRoundForward size={45} />}
            radius={false}
            padding={false}
          />
        </div>
      </div>
    </div>
  );
}

export default SportsArticle;
