import Player from "./Player";
import players from "../players";

function PlayersList() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5 fw-bold">FIFA player cards</h1>

      <div className="row g-4">
        {players.map((player) => (
          <div className="col-sm-6 col-lg-3" key={player.name}>
            <Player
              name={player.name}
              team={player.team}
              nationality={player.nationality}
              jerseyNumber={player.jerseyNumber}
              age={player.age}
              image={player.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlayersList;
