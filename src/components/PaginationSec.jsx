import "../styles/components/PaginationSec.css";
import { useState } from "react";

import WhiteBorderDiv from "./WhiteBorderDiv";
import BlackBtn from "./BlackBtn";

// swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

//icons
import { IoIosArrowRoundForward, IoIosArrowRoundBack } from "react-icons/io";

function PaginationSec({ contents }) {
  const [isActive, setIsActive] = useState(0);

  const handleNavigation = (str) => {
    if (str === "prev") {
      if (isActive === 0) {
        return;
      }

      let newIsActive = isActive - 1;
      setIsActive(newIsActive);
    }

    if (str === "next") {
      if (isActive === contents.length - 1) {
        return;
      }

      let newIsActive = isActive + 1;
      setIsActive(newIsActive);
    }
  };

  return (
    <div style={{ background: "#F1F3F7" }}>
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: ".prev-btn",
          nextEl: ".next-btn",
        }}
      >
        {contents.map((content, index) => (
          <SwiperSlide className="recent-news-slide" key={index}>
            <img src={content.img} />
            <div className="recent-news-slide-text-con">
              <WhiteBorderDiv text={content.category} />
              <div className="slide-sub-main-title">
                <p style={{ fontWeight: "200" }}>{content.date}</p>
                <h1>{content.title.toUpperCase()}</h1>
                <p>{content.des}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="navigation-div">
        <div
          onClick={() => handleNavigation("prev")}
          className="prev-btn"
          style={{ opacity: isActive === 0 ? "0.5" : "" }}
        >
          <BlackBtn
            content={<IoIosArrowRoundBack size={45} />}
            radius={false}
            padding={false}
          />
        </div>

        <div className="pagination-span-con">
          {contents.map((content, index) => (
            <span
              className={`pagination-span ${isActive === index ? "active" : ""}`}
              key={index}
            >
              {index + 1}
            </span>
          ))}
        </div>

        <div
          onClick={() => handleNavigation("next")}
          className="next-btn"
          style={{ opacity: isActive === contents.length - 1 ? "0.5" : "" }}
        >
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

export default PaginationSec;
