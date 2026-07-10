import "../styles/sections/Category.css";
import { useEffect } from "react";
import CategoryContentBox from "../components/CategoryContentBox";

const category = [
  {
    sport: "FOOTBALL",
    img: "/category-section/soccer-ball.png",
    imgTitle: "/category-section/sportName/Football.png",
  },
  {
    sport: "BASCKET BALL",
    img: "/category-section/basket-ball.png",
    imgTitle: "/category-section/sportName/bascket-ball.png",
  },
  {
    sport: "CAR SPORT ",
    img: "/category-section/sport-car.png",
    imgTitle: "/category-section/sportName/car-sport.png",
  },
  {
    sport: "TABLE TENNIS",
    img: "/category-section/ping-pong.png",
    imgTitle: "/category-section/sportName/Table-Tennis.png",
  },
];

//gsap
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function Category() {
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#category-section",
        start: "40% bottom",
      },
    });

    tl.from(".category-card-0-con", { y: 100, opacity: 0 });
    tl.from(".category-card-2-con", { y: 100, opacity: 0 }, "<");
    tl.from(".category-card-1-con", { y: -100, opacity: 0 }, "<");
    tl.from(".category-card-3-con", { y: -100, opacity: 0 }, "<");
  }, []);

  return (
    <div id="category-section" className="section">
      <h2>Category</h2>
      <div className="category-box-con">
        {category.map((cate, index) => (
          <div className={`category-card-${index}-con `} key={index}>
            <CategoryContentBox
              sportname={cate.sport}
              imgTitle={cate.imgTitle}
              img={cate.img}
              reverse={index % 2 === 1}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;
