import "../styles/sections/Home.css";
import BlackBtn from "../components/BlackBtn";

function Home() {
  return (
    <div id="home-section" className="section">
      <div className="home-sec-content">
        <img className="basket-ball-img" src="/home-section/basketball.png" />
        <img className="title-home" src="/home-section/header-home.png" />
        <img
          className="basket-ball-player"
          src="/home-section/basketball-player.png"
        />
        <img className="today-news" src="/home-section/today-news.png" />
        <div className="continue-con">
          <div>
            <p>
              The EuroLeague Finals Top Scorer is the
              <br /> individual award for the player that gained
              <br /> the highest points in the EuroLeague Finals
            </p>
          </div>
          <BlackBtn content="CONTINUE READING" />
        </div>
      </div>
    </div>
  );
}

export default Home;
