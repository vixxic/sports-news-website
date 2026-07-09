import "../styles/sections/ClubRankings.css";
import { clubRankData } from "../data/recentAndRankData";

function ClubRankings() {
  return (
    <div id="club-rank-section">
      <h2>Clubs Ranking</h2>
      <div className="club-rank-table">
        <div className="club-rank-header-con">
          <p>Club</p>
          <div>
            <p>GP</p>
            <p>W</p>
            <p>D</p>
            <p>L</p>
            <p>F</p>
            <p>A</p>
            <p>GD</p>
          </div>
        </div>

        {clubRankData.map((club) => (
          <div
            className="club-rank-team-con"
            style={{
              borderBottom:
                club.id === clubRankData.length ? "" : "solid 1px #c1c3c6",
            }}
            key={club.id}
          >
            <div className="team">
              <p>{club.id}</p>
              <img src={club.img} />
              <p>{club.name}</p>
            </div>
            <div className="score">
              {club.score.map((score, index) => (
                <p key={index}>{score}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClubRankings;
