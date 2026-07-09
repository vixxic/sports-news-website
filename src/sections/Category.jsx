import "../styles/sections/Category.css";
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

function Category() {
  return (
    <div id="category-section" className="section">
      <h2>Category</h2>
      <div className="category-box-con">
        {category.map((cate, index) => (
          <div key={index}>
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
