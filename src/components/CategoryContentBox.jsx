import "../styles/components/CategoryContentBox.css";

function CategoryContentBox({ sportname, imgTitle, img, reverse }) {
  return (
    <div className={`category-card ${reverse ? "reverse" : ""}`}>
      <div
        style={{ padding: sportname === "BASCKET BALL" ? "3vw 0 " : "" }}
        className="category-name"
      >
        <img src={imgTitle} />
      </div>

      <div>
        <img
          style={{ width: sportname === "TABLE TENNIS" ? "100%" : "100%" }}
          src={img}
        ></img>
      </div>
    </div>
  );
}

export default CategoryContentBox;
