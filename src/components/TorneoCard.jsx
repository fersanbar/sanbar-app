import { useNavigate } from "react-router-dom";

export default function TorneoCard({ torneo }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/torneo/${torneo.id}`)}
    >
      {torneo.nombre}
    </div>
  );
}