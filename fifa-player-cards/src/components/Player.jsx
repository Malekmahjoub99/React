function Player({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown Nationality",
  jerseyNumber = 0,
  age = 0,
  image = "https://placehold.co/600x400?text=Player",
}) {
  return (
    <div
      className="card h-100 shadow-sm"
      style={{ borderRadius: "15px", overflow: "hidden" }}
    >
      <img
        src={image}
        className="card-img-top"
        alt={name}
        style={{ height: "250px", objectFit: "cover" }}
      />

      <div className="card-body text-center">
        <h5 className="card-title fw-bold">{name}</h5>

        <p className="card-text mb-1">
          <strong>Team:</strong> {team}
        </p>

        <p className="card-text mb-1">
          <strong>Nationality:</strong> {nationality}
        </p>

        <p className="card-text mb-1">
          <strong>Jersey Number:</strong> {jerseyNumber}
        </p>

        <p className="card-text mb-0">
          <strong>Age:</strong> {age}
        </p>
      </div>
    </div>
  );
}

export default Player;
